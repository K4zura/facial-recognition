import { useState, useEffect } from 'react';
import * as faceapi from 'face-api.js';
import { students, Student } from '../data/students';

interface NewStudent extends Omit<Student, 'id' | 'imageUrl'> {
  descriptor: Float32Array;
}

export const useFaceRecognition = () => {
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [registeredStudents, setRegisteredStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('registeredStudents');
    if (!saved) return [...students];
    
    // Convertir los descriptores serializados de vuelta a Float32Array
    const parsed = JSON.parse(saved);
    return parsed.map((student: any) => ({
      ...student,
      descriptor: student.descriptor ? new Float32Array(Object.values(student.descriptor)) : undefined
    }));
  });

  useEffect(() => {
    // Serializar los estudiantes antes de guardarlos
    const studentsToSave = registeredStudents.map(student => ({
      ...student,
      descriptor: student.descriptor ? Array.from(student.descriptor) : undefined
    }));
    localStorage.setItem('registeredStudents', JSON.stringify(studentsToSave));
  }, [registeredStudents]);

  useEffect(() => {
    const loadModels = async () => {
      try {
        setIsLoading(true);
        setError(null);

        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri('/models'),
          faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
          faceapi.nets.faceRecognitionNet.loadFromUri('/models')
        ]);

        await loadPreregisteredFaces();
        setIsModelLoaded(true);
      } catch (error) {
        console.error('Error loading models:', error);
        setError('Error al cargar los modelos de reconocimiento facial. Por favor, recarga la página.');
      } finally {
        setIsLoading(false);
      }
    };

    loadModels();
  }, []);

  const loadPreregisteredFaces = async () => {
    const loadedStudents = [...registeredStudents];
    
    for (const student of loadedStudents) {
      if (!student.descriptor && student.imageUrl) {
        try {
          const img = await faceapi.fetchImage(student.imageUrl);
          const detection = await faceapi
            .detectSingleFace(img)
            .withFaceLandmarks()
            .withFaceDescriptor();
          
          if (detection) {
            student.descriptor = detection.descriptor;
          }
        } catch (error) {
          console.error(`Error loading face for student ${student.name}:`, error);
        }
      }
    }

    setRegisteredStudents(loadedStudents.filter(s => s.descriptor !== undefined));
  };

  const registerNewStudent = async (newStudent: NewStudent): Promise<boolean> => {
    const exists = registeredStudents.some(s => s.code === newStudent.code);
    
    if (exists) return false;

    const student: Student = {
      id: Date.now().toString(),
      imageUrl: '',
      ...newStudent,
      descriptor: new Float32Array(newStudent.descriptor) // Asegurar que sea Float32Array
    };

    setRegisteredStudents(prev => [...prev, student]);
    return true;
  };

  const detectFace = async (video: HTMLVideoElement) => {
    if (!isModelLoaded) return null;

    try {
      const detection = await faceapi
        .detectSingleFace(video, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.5 }))
        .withFaceLandmarks()
        .withFaceDescriptor();

      return detection;
    } catch (error) {
      console.error('Error detecting face:', error);
      throw new Error('Error al detectar el rostro');
    }
  };

  const findBestMatch = (
    descriptor: Float32Array,
    maxDistance: number = 0.6
  ): { student: Student | null; distance: number } => {
    if (registeredStudents.length === 0) return { student: null, distance: 1 };

    let bestMatch = { student: null, distance: Infinity };

    for (const student of registeredStudents) {
      if (!student.descriptor) continue;
      
      // Asegurar que ambos descriptores sean Float32Array
      const currentDescriptor = new Float32Array(student.descriptor);
      const targetDescriptor = new Float32Array(descriptor);
      
      if (currentDescriptor.length !== targetDescriptor.length) {
        console.error('Descriptor length mismatch:', currentDescriptor.length, targetDescriptor.length);
        continue;
      }

      const distance = faceapi.euclideanDistance(targetDescriptor, currentDescriptor);
      if (distance < bestMatch.distance) {
        bestMatch = { student, distance };
      }
    }

    return bestMatch.distance <= maxDistance ? bestMatch : { student: null, distance: bestMatch.distance };
  };

  return {
    isModelLoaded,
    isLoading,
    error,
    detectFace,
    findBestMatch,
    registerNewStudent,
    registeredStudents
  };
};
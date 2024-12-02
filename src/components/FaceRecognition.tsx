import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import { Loader2, AlertCircle, UserPlus, Search } from 'lucide-react';
import { WebcamCapture } from './WebcamCapture';
import { StudentRegistrationForm } from './StudentRegistrationForm';
import { useFaceRecognition } from '../hooks/useFaceRecognition';
import { useAttendance } from '../hooks/useAttendance';

interface StudentFormData {
  name: string;
  code: string;
  faculty: string;
  program: string;
  semester: number;
}

const initialFormData: StudentFormData = {
  name: '',
  code: '',
  faculty: '',
  program: '',
  semester: 1
};

const FaceRecognition = () => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'recognize' | 'register'>('recognize');
  const [formData, setFormData] = useState<StudentFormData>(initialFormData);
  const [recognitionResult, setRecognitionResult] = useState<string | null>(null);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const { 
    isModelLoaded, 
    isLoading, 
    error, 
    detectFace, 
    findBestMatch,
    registerNewStudent 
  } = useFaceRecognition();
  const { addAttendance } = useAttendance();

  const handleFormChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'El nombre es requerido';
    if (!formData.code.trim()) return 'El código es requerido';
    if (!formData.faculty) return 'La facultad es requerida';
    if (!formData.program) return 'El programa es requerido';
    if (!formData.semester) return 'El semestre es requerido';
    return null;
  };

  const drawFaceDetection = useCallback((detection: faceapi.WithFaceLandmarks<WithFaceDescriptor<DetectedFace>>, canvas: HTMLCanvasElement, video: HTMLVideoElement) => {
    const displaySize = { width: video.videoWidth, height: video.videoHeight };
    faceapi.matchDimensions(canvas, displaySize);
    
    const resizedDetection = faceapi.resizeResults(detection, displaySize);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      faceapi.draw.drawDetections(canvas, [resizedDetection]);
      faceapi.draw.drawFaceLandmarks(canvas, [resizedDetection]);
    }
  }, []);

  const captureAndProcess = async () => {
    if (!webcamRef.current?.video || !canvasRef.current || !isModelLoaded) return;

    try {
      setProcessingError(null);
      setRecognitionResult(null);

      const video = webcamRef.current.video;
      const canvas = canvasRef.current;
      const detection = await detectFace(video);

      if (!detection) {
        throw new Error('No se detectó ningún rostro. Por favor, asegúrate de que tu rostro sea claramente visible.');
      }

      drawFaceDetection(detection, canvas, video);

      if (mode === 'register') {
        const validationError = validateForm();
        if (validationError) {
          throw new Error(validationError);
        }

        const success = await registerNewStudent({
          ...formData,
          descriptor: detection.descriptor
        });

        if (success) {
          setRecognitionResult(`Estudiante ${formData.name.trim()} registrado exitosamente`);
          setFormData(initialFormData);
        } else {
          throw new Error('Ya existe un estudiante con este código.');
        }
      } else {
        const match = findBestMatch(detection.descriptor);
        
        if (match.student) {
          setRecognitionResult(`El estudiante coincide`);
          addAttendance(match.student);
        } else {
          setRecognitionResult('El estudiante no está registrado');
        }
      }
    } catch (error) {
      console.error('Error processing face:', error);
      setProcessingError(error instanceof Error ? error.message : 'Ocurrió un error desconocido');
    }
  };

  const handleModeChange = (newMode: 'recognize' | 'register') => {
    setMode(newMode);
    setRecognitionResult(null);
    setProcessingError(null);
    if (newMode === 'register') {
      setFormData(initialFormData);
    }
  };

  return (
    <div className="p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Sistema de Reconocimiento Facial
          </h1>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-8">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-600">Cargando modelos de reconocimiento facial...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button
                  onClick={() => handleModeChange('recognize')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                    mode === 'recognize'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Search size={20} />
                  Verificar Identidad
                </button>
                <button
                  onClick={() => handleModeChange('register')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                    mode === 'register'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <UserPlus size={20} />
                  Registrar Estudiante
                </button>
              </div>

              {mode === 'register' && (
                <div className="mb-6">
                  <StudentRegistrationForm
                    formData={formData}
                    onChange={handleFormChange}
                  />
                </div>
              )}

              <WebcamCapture
                webcamRef={webcamRef}
                canvasRef={canvasRef}
                onCapture={captureAndProcess}
                isModelLoaded={isModelLoaded}
                mode={mode}
              />

              {processingError && (
                <div className="mt-4 p-4 bg-red-50 rounded-lg flex items-center gap-2">
                  <AlertCircle className="text-red-500" size={20} />
                  <p className="text-red-700">{processingError}</p>
                </div>
              )}

              {recognitionResult && (
                <div className={`mt-4 p-4 rounded-lg ${
                  recognitionResult.includes('coincide') 
                    ? 'bg-green-50 text-green-800'
                    : recognitionResult.includes('registrado exitosamente')
                    ? 'bg-green-50 text-green-800'
                    : 'bg-yellow-50 text-yellow-800'
                }`}>
                  <p className="text-center text-lg font-semibold">
                    {recognitionResult}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FaceRecognition;
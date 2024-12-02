import { useState, useEffect } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as blazeface from '@tensorflow-models/blazeface';

export interface Person {
  name: string;
  embedding: Float32Array;
}

export const useFaceDetection = () => {
  const [model, setModel] = useState<blazeface.BlazeFaceModel | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadModel = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Ensure TensorFlow.js is ready
        await tf.ready();
        
        // Load BlazeFace model
        const loadedModel = await blazeface.load();
        setModel(loadedModel);
        setIsLoading(false);
      } catch (err) {
        console.error('Error loading model:', err);
        setError('Failed to load face detection model. Please refresh the page.');
        setIsLoading(false);
      }
    };

    loadModel();
  }, []);

  const detectFace = async (video: HTMLVideoElement) => {
    if (!model) return null;

    try {
      // Get predictions
      const predictions = await model.estimateFaces(video, false);
      
      if (predictions.length === 0) {
        throw new Error('No face detected! Please ensure your face is clearly visible.');
      }

      // Return the first detected face
      return predictions[0];
    } catch (error) {
      console.error('Error detecting face:', error);
      throw error;
    }
  };

  return {
    isModelLoaded: !!model,
    isLoading,
    error,
    detectFace,
  };
};
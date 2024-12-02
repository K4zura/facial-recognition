import React from 'react';
import Webcam from 'react-webcam';
import { Camera } from 'lucide-react';

interface WebcamCaptureProps {
  webcamRef: React.RefObject<Webcam>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  onCapture: () => void;
  isModelLoaded: boolean;
  mode: 'recognize' | 'register';
}

export const WebcamCapture: React.FC<WebcamCaptureProps> = ({
  webcamRef,
  canvasRef,
  onCapture,
  isModelLoaded,
  mode,
}) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <Webcam
        ref={webcamRef}
        className="rounded-lg w-full"
        mirrored
        screenshotFormat="image/jpeg"
      />
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 z-10"
      />
      <button
        onClick={onCapture}
        disabled={!isModelLoaded}
        className={`mt-6 w-full font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed ${
          mode === 'register'
            ? 'bg-green-600 hover:bg-green-700 text-white'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        <Camera size={20} />
        {mode === 'register' ? 'Registrar Rostro' : 'Verificar Identidad'}
      </button>
    </div>
  );
};
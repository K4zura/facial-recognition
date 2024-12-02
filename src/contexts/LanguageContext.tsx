import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'es';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    title: 'Face Recognition System',
    loading: 'Loading face recognition models...',
    registerMode: 'Register Face',
    recognizeMode: 'Recognize Face',
    enterName: "Enter person's name",
    noFaceDetected: 'No face detected! Please ensure your face is clearly visible.',
    enterNameFirst: 'Please enter a name before registering.',
    personExists: 'A person with this name already exists.',
    registerSuccess: 'Successfully registered {name}!',
    registerFirst: 'Please register at least one face first.',
    noMatch: 'No match found. Person not recognized.',
    matchFound: 'Matched with {name} (Confidence: {confidence}%)',
    registeredPeople: 'Registered People: {count}',
    captureButton: {
      register: 'Register Face',
      recognize: 'Recognize Face'
    }
  },
  es: {
    title: 'Sistema de Reconocimiento Facial',
    loading: 'Cargando modelos de reconocimiento facial...',
    registerMode: 'Registrar Rostro',
    recognizeMode: 'Reconocer Rostro',
    enterName: 'Ingrese el nombre de la persona',
    noFaceDetected: '¡No se detectó ningún rostro! Asegúrese de que su rostro sea claramente visible.',
    enterNameFirst: 'Por favor, ingrese un nombre antes de registrar.',
    personExists: 'Ya existe una persona con este nombre.',
    registerSuccess: '¡{name} registrado exitosamente!',
    registerFirst: 'Por favor, registre al menos un rostro primero.',
    noMatch: 'No se encontró coincidencia. Persona no reconocida.',
    matchFound: 'Coincidencia con {name} (Confianza: {confidence}%)',
    registeredPeople: 'Personas Registradas: {count}',
    captureButton: {
      register: 'Registrar Rostro',
      recognize: 'Reconocer Rostro'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, params?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let translation = translations[language];
    
    for (const k of keys) {
      translation = translation[k] as any;
      if (!translation) return key;
    }

    if (params) {
      return Object.entries(params).reduce(
        (str, [key, value]) => str.replace(`{${key}}`, String(value)),
        translation as string
      );
    }

    return translation as string;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
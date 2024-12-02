import React from 'react';
import { Search, UserPlus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ModeSelectorProps {
  mode: 'register' | 'recognize';
  onModeChange: (mode: 'register' | 'recognize') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, onModeChange }) => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      <button
        onClick={() => onModeChange('recognize')}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
          mode === 'recognize'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        <Search size={20} />
        {t('recognizeMode')}
      </button>
      <button
        onClick={() => onModeChange('register')}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
          mode === 'register'
            ? 'bg-green-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        <UserPlus size={20} />
        {t('registerMode')}
      </button>
    </div>
  );
};
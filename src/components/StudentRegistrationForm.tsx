import React from 'react';
import { faculties, getProgramSemesters } from '../data/programs';

interface StudentRegistrationFormProps {
  formData: {
    name: string;
    code: string;
    faculty: string;
    program: string;
    semester: number;
  };
  onChange: (field: string, value: string | number) => void;
}

export const StudentRegistrationForm: React.FC<StudentRegistrationFormProps> = ({
  formData,
  onChange,
}) => {
  const selectedFaculty = faculties.find(f => f.name === formData.faculty);
  const maxSemesters = formData.program ? getProgramSemesters(formData.program) : 10;

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Nombre Completo
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Nombre del estudiante"
        />
      </div>

      <div>
        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
          Código Estudiantil
        </label>
        <input
          type="text"
          id="code"
          value={formData.code}
          onChange={(e) => onChange('code', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="Ej: 2023114001"
        />
      </div>

      <div>
        <label htmlFor="faculty" className="block text-sm font-medium text-gray-700 mb-1">
          Facultad
        </label>
        <select
          id="faculty"
          value={formData.faculty}
          onChange={(e) => {
            onChange('faculty', e.target.value);
            onChange('program', ''); // Reset program when faculty changes
            onChange('semester', 1); // Reset semester when faculty changes
          }}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="">Selecciona una facultad</option>
          {faculties.map((faculty) => (
            <option key={faculty.name} value={faculty.name}>
              {faculty.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="program" className="block text-sm font-medium text-gray-700 mb-1">
          Programa
        </label>
        <select
          id="program"
          value={formData.program}
          onChange={(e) => {
            onChange('program', e.target.value);
            onChange('semester', 1); // Reset semester when program changes
          }}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          disabled={!selectedFaculty}
        >
          <option value="">Selecciona un programa</option>
          {selectedFaculty?.programs.map((program) => (
            <option key={program.name} value={program.name}>
              {program.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-1">
          Semestre
        </label>
        <select
          id="semester"
          value={formData.semester}
          onChange={(e) => onChange('semester', parseInt(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          disabled={!formData.program}
        >
          <option value="">Selecciona el semestre</option>
          {Array.from({ length: maxSemesters }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num}º Semestre
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
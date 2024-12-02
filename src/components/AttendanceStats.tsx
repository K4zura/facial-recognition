import React from 'react';
import { useAttendance } from '../hooks/useAttendance';
import { Trash2, School, Users, BookOpen } from 'lucide-react';

const AttendanceStats = () => {
  const { getStudentStats, getFacultyStats, getTotalAttendance, clearAttendance } = useAttendance();
  const studentStats = getStudentStats();
  const facultyStats = getFacultyStats();
  const total = getTotalAttendance();

  return (
    <div className="p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header with total count and clear button */}
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Estadísticas de Asistencia
            </h1>
            <button
              onClick={clearAttendance}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <Trash2 className="w-5 h-5 mr-2" />
              Limpiar Registros
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600 font-medium">Total Ingresos</p>
                  <p className="text-2xl font-bold text-blue-800">{total}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Statistics */}
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <School className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-800">Estadísticas por Facultad</h2>
          </div>
          <div className="grid gap-6">
            {facultyStats.map(({ faculty, count, programs }) => (
              <div key={faculty} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">{faculty}</h3>
                  <span className="px-4 py-1 bg-indigo-100 text-indigo-800 rounded-full font-medium">
                    {count} ingresos
                  </span>
                </div>
                <div className="space-y-3">
                  {programs.map(({ name, count }) => (
                    <div key={name} className="flex justify-between items-center pl-4 text-gray-600">
                      <span>{name}</span>
                      <span className="font-medium">{count} ingresos</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Details */}
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-800">Detalle por Estudiante</h2>
          </div>
          <div className="grid gap-4">
            {studentStats.map(({ id, code, name, faculty, program, semester, count, lastEntry }) => (
              <div
                key={id}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-green-200 transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Estudiante</p>
                    <p className="font-semibold text-gray-800">{name}</p>
                    <p className="text-sm text-gray-600">Código: {code}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Facultad</p>
                    <p className="font-semibold text-gray-800">{faculty}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Programa</p>
                    <p className="font-semibold text-gray-800">{program}</p>
                    <p className="text-sm text-gray-600">Semestre {semester}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ingresos</p>
                    <p className="font-semibold text-gray-800">{count}</p>
                    {lastEntry && (
                      <p className="text-sm text-gray-600">
                        Último: {new Date(lastEntry).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {studentStats.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No hay registros de asistencia aún.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;
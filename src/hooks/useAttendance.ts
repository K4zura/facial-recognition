import { useState, useEffect } from 'react';
import { Student } from '../data/students';

export interface AttendanceRecord {
  studentId: string;
  studentCode: string;
  studentName: string;
  faculty: string;
  program: string;
  semester: number;
  timestamp: number;
}

interface FacultyStats {
  faculty: string;
  count: number;
  programs: {
    name: string;
    count: number;
  }[];
}

export const useAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('attendanceRecords');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  const addAttendance = (student: Student) => {
    const newRecord: AttendanceRecord = {
      studentId: student.id,
      studentCode: student.code,
      studentName: student.name,
      faculty: student.faculty,
      program: student.program,
      semester: student.semester,
      timestamp: Date.now()
    };
    setAttendanceRecords(prev => [...prev, newRecord]);
  };

  const getStudentStats = () => {
    const stats = new Map<string, {
      code: string;
      name: string;
      faculty: string;
      program: string;
      semester: number;
      count: number;
      lastEntry?: number;
    }>();
    
    attendanceRecords.forEach(record => {
      const current = stats.get(record.studentId) || {
        code: record.studentCode,
        name: record.studentName,
        faculty: record.faculty,
        program: record.program,
        semester: record.semester,
        count: 0
      };
      stats.set(record.studentId, {
        ...current,
        count: current.count + 1,
        lastEntry: record.timestamp
      });
    });

    return Array.from(stats.entries()).map(([id, data]) => ({
      id,
      ...data
    }));
  };

  const getFacultyStats = (): FacultyStats[] => {
    const facultyMap = new Map<string, Map<string, number>>();
    
    attendanceRecords.forEach(record => {
      if (!facultyMap.has(record.faculty)) {
        facultyMap.set(record.faculty, new Map());
      }
      const programMap = facultyMap.get(record.faculty)!;
      programMap.set(record.program, (programMap.get(record.program) || 0) + 1);
    });

    return Array.from(facultyMap.entries()).map(([faculty, programs]) => ({
      faculty,
      count: Array.from(programs.values()).reduce((sum, count) => sum + count, 0),
      programs: Array.from(programs.entries()).map(([name, count]) => ({
        name,
        count
      }))
    }));
  };

  const getTotalAttendance = () => attendanceRecords.length;

  const clearAttendance = () => {
    setAttendanceRecords([]);
    localStorage.removeItem('attendanceRecords');
  };

  return {
    attendanceRecords,
    addAttendance,
    getStudentStats,
    getFacultyStats,
    getTotalAttendance,
    clearAttendance
  };
};
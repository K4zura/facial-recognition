export interface Program {
  name: string;
  semesters: number;
}

export interface Faculty {
  name: string;
  programs: Program[];
}

export const faculties: Faculty[] = [
  {
    name: 'Ingeniería',
    programs: [
      {
        name: 'Tecnología en Desarrollo de Software',
        semesters: 6
      },
      {
        name: 'Ingeniería Informática',
        semesters: 10
      },
      {
        name: 'Ingeniería Multimedia',
        semesters: 10
      }
    ]
  },
  {
    name: 'Administración',
    programs: [
      {
        name: 'Administración de Empresas',
        semesters: 10
      },
      {
        name: 'Tecnología Gestión Empresarial',
        semesters: 6
      },
      {
        name: 'Tecnología en Gestión Comercial y de Mercados',
        semesters: 6
      }
    ]
  },
  {
    name: 'Diseño',
    programs: [
      {
        name: 'Diseño Visual',
        semesters: 10
      },
      {
        name: 'Arquitectura',
        semesters: 10
      },
      {
        name: 'Tecnología en Delineantes de Arquitectura',
        semesters: 6
      }
    ]
  }
];

export const getProgramSemesters = (programName: string): number => {
  for (const faculty of faculties) {
    const program = faculty.programs.find(p => p.name === programName);
    if (program) {
      return program.semesters;
    }
  }
  return 10; // Default value if program is not found
};
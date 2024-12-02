export interface Student {
  id: string;
  code: string;
  name: string;
  imageUrl: string;
  faculty: string;
  program: string;
  semester: number;
  descriptor?: Float32Array;
}

export const students: Student[] = [
  {
    id: '1',
    code: '50122005',
    name: 'Johann Bonilla',
    imageUrl: '/students/Johann.jpeg',
    faculty: 'Ingeniería',
    program: 'Tecnología en Desarrollo de Software',
    semester: 6
  },
  {
    id: '2',
    code: '2021114052',
    name: 'María García',
    imageUrl: '/students/maria.jpg',
    faculty: 'Ingeniería',
    program: 'Ingeniería Informática',
    semester: 4
  },
  {
    id: '3',
    code: '2019213045',
    name: 'Carlos López',
    imageUrl: '/students/carlos.jpg',
    faculty: 'Administración',
    program: 'Administración de Empresas',
    semester: 8
  },
  {
    id: '4',
    code: '2022312023',
    name: 'Ana Martínez',
    imageUrl: '/students/ana.jpg',
    faculty: 'Diseño',
    program: 'Diseño Gráfico',
    semester: 3
  }
];
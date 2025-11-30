import { MedicalOrderCategory } from '../models/medicalOrder-category.type';

export const medicalOrderCategory: MedicalOrderCategory[] = [
  {
    title: 'Tratamientos',
    icon: 'healing',
    orders: [],
    color: 'text-green-600',
  },
  {
    title: 'Prescripciones',
    icon: 'medication',
    orders: [],
    color: 'text-purple-600',
  },
  {
    title: 'Exámenes',
    icon: 'science',
    orders: [],
    color: 'text-orange-600',
  },
];

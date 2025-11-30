import { specialty } from '../../specialty.type';

export type DTODoctor = {
  id?: number;
  documentType: string;
  documentNumber: number;
  name: string;
  lastName: string;
  genre: string;
  dateOfBirth: string;
  birthPlace: string;
  phoneNumber: number;
  doctorData: doctorData;
};

export interface doctorData {
  id: number;
  rethusNumber: string;
  specialties: specialty[];
}

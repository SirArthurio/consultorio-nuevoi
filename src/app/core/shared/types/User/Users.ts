import { MedicalHistory } from '../MedicalHistory/MedicalHistory';
import { role } from '../role.type';

export interface Patient
  extends Omit<
    Person,
    'email' | 'password' | 'rol' | 'personType' | 'personId'
  > {
  address: string;
  profession: string;
  maritalStatus: string;
  medicalHistory?: MedicalHistory;
  bloodType: string;
  phoneNumber: number;
}
export interface Secretarie
  extends Omit<Person, 'rol' | 'personId' | 'personType'> {}

export interface Doctor extends Person {
  specialtiesId: number[];
  rethusNumber: string;
}

export interface Person {
  id?: number;
  name: string;
  lastName: string;
  email: string;
  password: string;
  rol: role;
  documentType: string;
  documentNumber: string;
  genre: string;
  dateOfBirth: Date | string;
  birthPlace: string;
  createdAt?: Date;
  updatedAt?: Date;
  personId: number;
  personType: string;
}

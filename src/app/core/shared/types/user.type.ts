import { role } from './role.type';
import { userData } from './userData.type';

export type user = {
  id?: number;
  documentType: string;
  documentNumber: number;
  name: string;
  lastName: string;
  genre: string;
  dateOfBirth: string;
  birthPlace: string;
  phoneNumber: string;
  email?: string;
  role: role;
  personType: string;
  userData: userData;
};

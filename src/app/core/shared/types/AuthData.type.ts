import { role } from './role.type';

export type LoginData = {
  accessToken: string;
  user: user;
};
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
  adminData: adminData;
};
export type adminData = {
  id: number;
};

export type userData = {
  id: number;
  email: string;
  role: role;
  personId: number;
  personType: string;
};
export type personType = {
  id: number;
  name: string;
};
export type currentUserData = {
  user: user;
};

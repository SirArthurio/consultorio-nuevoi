import { DTOEps } from '../../EPS/DTOEps';

export type PatientData = {
  eps: DTOEps;
  profession: string;
  id: number;
  address: string;
  maritalStatus: string;
  bloodType: string;
};

import { maritalStatus } from '@core/shared/enums/marital-status-types.enum';

export type pacienteForm = {
  hc_no: number;
  name: string;
  lastName: string;
  documentType: string;
  documentNumber: string;
  genre: string;
  dateOfBirth: Date;
  birthPlace: string;
  address: string;
  profession: string;
  maritalStatus: maritalStatus;
};

import { Doctor } from '@core/shared/types';

export interface DoctorPayload
  extends Omit<Doctor, 'rol' | 'personId' | 'personType'> {}

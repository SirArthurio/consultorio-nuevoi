import { MedicalOrder } from '@core/shared/types';

export type MedicalOrderCategory = {
  title: string;
  icon: string;
  orders: MedicalOrder[];
  color: string;
};

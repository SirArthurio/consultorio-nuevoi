import { MeasurementUnit } from '../MeasurementUnit/MeasurementUnit';

export type DTOItemsExamResult = {
  id: number;
  createdAt: string;
  updatedAt: string;
  parameter: string;
  value: string;
  unit: MeasurementUnit;
  referenceMin: string;
  referenceMax: string;
};

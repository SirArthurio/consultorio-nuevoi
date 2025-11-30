import { Examination } from '../Examination.type';
import { DTOtreatmentMO } from '../Treatment/DTOtreatmentMOT';
import { Prescription } from '../Prescription.interface';
export type MedicalOrder = {
  id?: string | number;
  observations: string;
  evolutionRecordId?: number;
  typeMedicalOrder: string;
  reason: string;
  priority: string;
};
export type MedicalOrderExamination = MedicalOrder & {
  examination: Examination;
};
export type MedicalOrderPrescription = MedicalOrder & {
  prescription: Prescription;
};
export type MedicalOrderTreatment = MedicalOrder & {
  treatment: DTOtreatmentMO;
};
//cuando se coje del anterior pasa que se trae las ordenes medicas asociadas

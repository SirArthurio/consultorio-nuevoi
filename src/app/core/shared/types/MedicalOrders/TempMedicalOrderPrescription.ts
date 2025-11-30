import { MedicalOrderPrescription } from "./MedicalOrder";

export type TempMedicalOrderPrescription = Omit<MedicalOrderPrescription, 'evolutionRecordId'>;
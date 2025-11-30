import { MedicalOrderTreatment } from "./MedicalOrder";

export type TempMedicalTreatment = Omit<MedicalOrderTreatment, 'evolutionRecordId'>;
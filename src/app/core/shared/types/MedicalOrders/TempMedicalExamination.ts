import { MedicalOrderExamination } from "./MedicalOrder";

export type TempMedicalExamination = Omit<MedicalOrderExamination, 'evolutionRecordId'>;
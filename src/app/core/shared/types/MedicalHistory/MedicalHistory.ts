import {
  EvolutionRecord,
  MinimalEvolutionRecords,
} from '../EvolutionRecord/EvolutionRecord';
import { Patient } from '../User/Users';

export type MedicalHistory = {
  medicalHistoryNumber: number;
  createdAt?: Date;
  updatedAt?: Date;
  medicalHistoryProperties: MedicalHistoryProperties;
  patient: Patient;
  evolutionRecords: EvolutionRecord[];
  minimalEvolutionRecords?: EvolutionRecord[];
};
export type ResponseMedicalHistory = {
  medicalHistoryProperties: Partial<MedicalHistory>;
  patient: Partial<Patient>;
  lastEvolutionRecord: EvolutionRecord;
  minimalEvolutionRecords: MinimalEvolutionRecords[];
};

export type MedicalHistoryProperties = {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  medicalHistoryNumber: number;
};

import { MinimalEvolutionRecords } from '../EvolutionRecord/EvolutionRecord';
import { Patient } from '../User/Users';
import { MedicalHistoryProperties } from './MedicalHistory';

export type DtoMedicalHistoryReceive = {
  patient: Patient;
  minimalEvolutionRecords: MinimalEvolutionRecords[];
  medicalHistoryProperties: MedicalHistoryProperties;
};

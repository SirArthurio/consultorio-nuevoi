export type EvolutionRecord = {
  id: number;
  consultationReason: string;
  currentIllness: string;
  pathology: string;
  allergy: string;
  toxin: string;
  smoke: boolean;
  hospitalized: boolean;
  familyHistory: string;
  surgical: string;
  menarche: number;
  mestrualCycles: string;
  planning: string;
  vaccines: string;
  plannedPregnancy: boolean;
  obstetric: string;
  psychologyEvaluation: boolean;
  nutritionEvaluation: boolean;
  dentistryEvaluation: boolean;
  paraclinics: string;
  ultrasound: string;
  bloodPressure: string;
  heartRate: number;
  respiratoryRate: number;
  weight: number;
  height: number;
  bodyMassIndex: number;
  generalConditionId: number;
  cardioPulmonary: string;
  abdomen: string;
  genitals: string;
  centralNervousSystem: string;
  extremities: string;
  diagnosis: {
    icdCodes: {
      code: string;
    }[];
    observation: string;
  };
  analysis: string;
  medicalPlan: string;
  doctorId: number;
  patientId: number;
};

export interface MinimalEvolutionRecords {
  id: number;
  createdAt: Date;
  evolutionRecordNumber: number;
}

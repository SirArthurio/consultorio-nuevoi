import { Antecedentes } from './antecedentes';
import { Diagnostico } from './diagnostico';
import { Evaluaciones } from './evaluaciones';
import { SignosVitales } from './signos-vitales';

export interface Perinatologia {
  evolutionRecordNumber: number;
  consultationReason: string;
  generalCondition: {
    id: number;
    name: string;
    color: string;
  };
  cardioPulmonary: string;
  abdomen: string;
  genitals: string;
  centralNervousSystem: string;
  extremities: string;
  analysis: string;
  medicalPlan: string;
  generalConditionId: number;

  antecedentes: Antecedentes;
  signosVitales: SignosVitales;
  evaluaciones: Evaluaciones;
  diagnostico: Diagnostico;
}

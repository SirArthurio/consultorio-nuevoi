import { Code } from "../Code/Code";
import { DTOCodeCreate } from "../Code/DTOCodeCreate";

export type DTODiagnosisReceive = {
  id: number;
  icd: [Code];
  observation: string;
};



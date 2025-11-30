export interface DiagnosticoItem {
  id?: number;
  code: string;
  description: string;
}

export interface Diagnostico {
  id?: number;
  icdCodes: DiagnosticoItem[];
  observation: string;
}

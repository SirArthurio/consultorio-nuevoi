import { DTOCodeCreate } from '../Code/DTOCodeCreate';

export type diagnosis = {
  id: number;
  icdCodes: [DTOCodeCreate];
  observation: string;
};

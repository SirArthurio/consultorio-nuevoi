import { Secretarie } from '../Users';

export type DTOReceiveSecretarie = Secretarie & {
  secretarieData: SecretarieData;
};

export type SecretarieData = {
  id: number;
};

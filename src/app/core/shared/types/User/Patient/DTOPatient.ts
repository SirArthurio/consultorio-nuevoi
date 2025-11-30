import { Afilliation } from '../../Afilliation.type';
import { Patient } from '../Users';

export type DTOPatient = {
  patient: Patient;
  affilliation: Afilliation;
};

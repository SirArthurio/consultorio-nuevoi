
import { Patient } from "../Users";
import { PatientData } from "./PatientData";

export type DTOReceivePatient = Patient & {
patientData: PatientData
};
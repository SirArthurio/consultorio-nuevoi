import { DTOReceivePatient } from '@core/shared/types/User/Patient/DTOReceivePatient';
import { pacienteForm } from '../model/pacienteForm.type';
import { map } from 'rxjs';
import { Injectable } from '@angular/core';
import { maritalStatus } from '@core/shared/enums/marital-status-types.enum';

@Injectable({ providedIn: 'root' })
export class pacientDataToFormPaciente {
  static convertPacientDataToFormPaciente(
    paciente: DTOReceivePatient
  ): pacienteForm {
    return {
      name: paciente.name,
      documentNumber: paciente.documentNumber,
      address: paciente.address,
      birthPlace: paciente.birthPlace,
      dateOfBirth: new Date(paciente.dateOfBirth),
      documentType: paciente.documentType,
      genre: paciente.genre,
      hc_no: paciente.medicalHistory?.medicalHistoryNumber ?? 0,
      lastName: paciente.lastName,
      maritalStatus: paciente.patientData.maritalStatus as maritalStatus,
      profession: paciente.patientData.profession,
    };
  }
}

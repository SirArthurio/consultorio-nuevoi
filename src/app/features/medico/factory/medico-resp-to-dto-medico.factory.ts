import { DTODoctor, DTOEditDoctor } from '@core/shared/types';
import { DoctorPayload } from '../models/payloads/medico-payload';

export function DtoDoctorToDoctorPayload(Doctor: DTODoctor): DoctorPayload {
  const medico: DoctorPayload = {
    name: Doctor.name,
    lastName: Doctor.lastName,
    birthPlace: Doctor.birthPlace,
    documentNumber: Doctor.documentNumber.toString(),
    documentType: Doctor.documentType,
    dateOfBirth: new Date(Doctor.dateOfBirth),
    genre: Doctor.genre,
    specialtiesId: Doctor.doctorData.specialties.map((id) => id.id),
    rethusNumber: Doctor.doctorData.rethusNumber,
    email: '',
    password: '',
  };
  return medico;
}

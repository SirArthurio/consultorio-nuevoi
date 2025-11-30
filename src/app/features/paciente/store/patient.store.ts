import { inject, signal } from '@angular/core';
import {
  DTOPatient,
  DTOPatientEdit,
  DTOReceivePatient,
  PatientData,
} from '@core/shared/types';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { PatientService } from '../service/patient.service';
import { firstValueFrom } from 'rxjs';

export type patientStoreValue = {
  patient: DTOReceivePatient | null;
  patients: DTOReceivePatient[];
};

const patientStoreInitialValue: patientStoreValue = {
  patient: null,
  patients: [],
};

export const PatientStore = signalStore(
  withState(patientStoreInitialValue),
  withMethods((store, patientService = inject(PatientService)) => ({
    setPatient(patient: DTOReceivePatient) {
      patchState(store, { patient });
    },
    setPatients(patients: DTOReceivePatient[]) {
      patchState(store, { patients });
    },
    resetPatient() {
      patchState(store, { patient: patientStoreInitialValue.patient });
    },
    resetPatients() {
      patchState(store, { patients: patientStoreInitialValue.patients });
    },

    async createPatient(patient: DTOPatient) {
      try {
        const data = await firstValueFrom(
          patientService.createPatient(patient)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
    async getPatient(document: string) {
      try {
        const data = await firstValueFrom(patientService.getPatient(document));
        return data;
      } catch (error) {
        throw error;
      }
    },
    async getPatients(page: number) {
      try {
        const data = await firstValueFrom(patientService.getAllPatients(page));
        return data;
      } catch (error) {
        throw error;
      }
    },
    async editPatient(patient: DTOPatientEdit, id: number) {
      try {
        const data = await firstValueFrom(
          patientService.EditPatient(patient, id)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
  }))
);

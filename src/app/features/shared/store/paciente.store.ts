import { inject } from '@angular/core';
import { DTOPatient } from '@core/shared/types/User/Patient/DTOPatient';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { PacienteService } from '../service/paciente.service';
import { DTOPatientEdit, DTOReceivePatient } from '@core/shared/types';

export type pacienteStoreValue = {
  paciente: DTOReceivePatient | null;
  pacientes: DTOReceivePatient[];
};

const pacienteStoreInitialValue: pacienteStoreValue = {
  paciente: null,
  pacientes: [],
};

export const PacienteStore = signalStore(
  { providedIn: 'root' },
  withState(pacienteStoreInitialValue),
  withMethods((store, pacienteService = inject(PacienteService)) => ({
    setPaciente(paciente: DTOReceivePatient) {
      patchState(store, { paciente });
    },
    setPacientes(pacientes: DTOReceivePatient[]) {
      patchState(store, { pacientes });
    },
    resetPaciente() {
      patchState(store, { paciente: pacienteStoreInitialValue.paciente });
    },
    resetPacientes() {
      patchState(store, { pacientes: pacienteStoreInitialValue.pacientes });
    },
    async getAllPacientes(page: number) {
      try {
        const data = await firstValueFrom(pacienteService.GetAllPatients(page));
        return data;
      } catch (error) {
        throw error;
      }
    },

    async getPaciente(id: string) {
      try {
        const data = await firstValueFrom(pacienteService.GetPatient(id));
        return data;
      } catch (error) {
        throw error;
      }
    },
    async editAfiliacionPaciente(id: number, editAfilacion: DTOPatientEdit) {
      try {
        const data = await firstValueFrom(
          pacienteService.EditPatient(editAfilacion, id)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },

    async createPaciente(paciente: DTOPatient) {
      try {
        const data = await firstValueFrom(
          pacienteService.CreatePatient(paciente)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
  }))
);

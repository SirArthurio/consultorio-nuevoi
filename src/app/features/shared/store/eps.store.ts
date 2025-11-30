import { inject } from '@angular/core';
import { DTOPatient } from '@core/shared/types/User/Patient/DTOPatient';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { PacienteService } from '../service/paciente.service';
import { DTOPatientEdit, DTOReceivePatient, EPS } from '@core/shared/types';
import { EPSService } from '../service/eps.service';

export type epsStoreValue = {
  eps: EPS[];
};

const epsStoreInitialValue: epsStoreValue = {
  eps: [],
};

export const EpsStore = signalStore(
  { providedIn: 'root' },
  withState(epsStoreInitialValue),
  withMethods((store, epsService = inject(EPSService)) => ({
    setEps(eps: EPS[]) {
      patchState(store, { eps });
    },

    resetEps() {
      patchState(store, { eps: epsStoreInitialValue.eps });
    },
    async getAllEps() {
      try {
        const data = await firstValueFrom(epsService.getAllEPS());
        return data;
      } catch (error) {
        throw error;
      }
    },

    async createEps(eps: EPS) {
      try {
        const data = await firstValueFrom(epsService.createEPS(eps));
        return data;
      } catch (error) {
        throw error;
      }
    },
  }))
);

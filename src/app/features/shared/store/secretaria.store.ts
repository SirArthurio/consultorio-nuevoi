import { inject } from '@angular/core';
import { DTOPatient } from '@core/shared/types/User/Patient/DTOPatient';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import {
  DTOPatientEdit,
  DTOReceiveSecretarie,
  Secretarie,
} from '@core/shared/types';
import { SecreatariesService } from '../../secretaria/service/secretarie.service';

export type secretariaStoreValue = {
  secretaria: DTOReceiveSecretarie | null;
  secretarias: DTOReceiveSecretarie[];
};

const SecretariastoreInitialValue: secretariaStoreValue = {
  secretaria: null,
  secretarias: [],
};

export const Secretariastore = signalStore(
  { providedIn: 'root' },
  withState(SecretariastoreInitialValue),
  withMethods((store, Secretariaservice = inject(SecreatariesService)) => ({
    setSecretaria(secretaria: DTOReceiveSecretarie) {
      patchState(store, { secretaria: secretaria });
    },
    setSecretarias(secretarias: DTOReceiveSecretarie[]) {
      patchState(store, { secretarias });
    },
    resetSecretaria() {
      patchState(store, { secretaria: SecretariastoreInitialValue.secretaria });
    },
    resetSecretarias() {
      patchState(store, {
        secretarias: SecretariastoreInitialValue.secretarias,
      });
    },
    async getAllSecretarias(page: number) {
      try {
        const data = await firstValueFrom(
          Secretariaservice.GetSecreataries(page)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },

    async getSecretaria(id: number) {
      try {
        const data = await firstValueFrom(Secretariaservice.GetSecretarie(id));
        return data;
      } catch (error) {
        throw error;
      }
    },

    async createSecretaria(secretaria: Secretarie) {
      try {
        const data = await firstValueFrom(
          Secretariaservice.CreateSecreataries(secretaria)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
  }))
);

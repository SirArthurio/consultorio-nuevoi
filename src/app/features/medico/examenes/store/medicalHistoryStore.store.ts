import { inject } from '@angular/core';
import { DtoMedicalHistoryReceive } from '@core/shared/types';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { MedicalHistoryService } from '../service/medicalHistory.service';
import { firstValueFrom } from 'rxjs';

type medicalHistoryStoreValue = {
  historiaPerinatal: DtoMedicalHistoryReceive | null;
  existenEvolutions: boolean;
};

const historiaPerinatalStoreInitialValue: medicalHistoryStoreValue = {
  historiaPerinatal: null,
  existenEvolutions: false,
};

export const MedicalHistoryStore = signalStore(
  { providedIn: 'root' },
  withState(historiaPerinatalStoreInitialValue),

  withMethods(
    (store, medicalHistoryService = inject(MedicalHistoryService)) => ({
      setHistoriaPerinatal(historiaPerinatal: DtoMedicalHistoryReceive) {
        patchState(store, { historiaPerinatal });
      },
      setExistenEvolution() {
        patchState(store, { existenEvolutions: true });
      },

      //resets
      resetStore() {
        patchState(store, historiaPerinatalStoreInitialValue);
      },
      resetMedicalHistory() {
        patchState(store, { historiaPerinatal: null });
      },
      resetExistenEvolution() {
        patchState(store, { existenEvolutions: false });
      },
      async getMedicalhistoryWithDocument(document: string) {
        try {
          const data = await firstValueFrom(
            medicalHistoryService.GetHistoryByDocument(document)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      async createMedicalHistory(id: number) {
        try {
          const data = await firstValueFrom(
            medicalHistoryService.CreateHistory(id)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
    })
  )
);

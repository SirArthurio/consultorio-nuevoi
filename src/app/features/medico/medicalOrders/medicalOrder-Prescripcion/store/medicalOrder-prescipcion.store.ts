import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { effect, inject } from '@angular/core';
import { UuidService } from '@core/shared/service/uuid.service';
import { MedicalOrderPrescription } from '@core/shared/types';
import { keys } from 'src/app/features/auth/const/keys.const';

type MOPTempState = {
  id: string | null;
  pacienteId: number | null;
  MOPrescriptionTemp: MedicalOrderPrescription | null;
  MOPrescriptionTemps: MedicalOrderPrescription[];
};

export const MOPTempInitialData: MOPTempState = {
  id: '',
  pacienteId: null,
  MOPrescriptionTemp: null,
  MOPrescriptionTemps: [],
};

export const MedicalOrderPrescriptionStore = signalStore(
  { providedIn: 'root' },
  withState(MOPTempInitialData),

  withMethods((store, uuidService = inject(UuidService)) => ({
    setID(id: string) {
      patchState(store, { id: id });
    },
    setPacienteID(pacienteID: number) {
      patchState(store, { pacienteId: pacienteID });
    },
    setMOPtemp(MOP: MedicalOrderPrescription) {
      patchState(store, { MOPrescriptionTemp: MOP });
    },
    resetMOPtemp: () => {
      patchState(store, {
        MOPrescriptionTemp: MOPTempInitialData.MOPrescriptionTemp,
      });
    },

    updateMOPTemp(newData: MedicalOrderPrescription) {
      try {
        const pacienteActual = store.pacienteId();
        if (!pacienteActual) throw Error('No hay paciente');
        const datos = store.MOPrescriptionTemp();
        if (datos) {
          newData.id = datos.id;
        } else {
          newData.id = uuidService.getUuid();
        }
        if (store.pacienteId() === pacienteActual) {
          patchState(store, { MOPrescriptionTemp: newData });
          localStorage.setItem(
            `${keys.mop}${pacienteActual}`,
            JSON.stringify(newData)
          );
        }
        return true;
      } catch (error) {
        throw error;
      }
    },
    deleteLocalMOPTemp() {
      const pacienteID = store.pacienteId();
      this.resetMOPtemp();
      localStorage.removeItem(`${keys.mop}${pacienteID}`);
    },
    resetStore() {
      patchState(store, MOPTempInitialData);
    },
    getMOPTemp(): MedicalOrderPrescription | null {
      const pacienteId = store.pacienteId();
      const data = localStorage.getItem(`${keys.mop}${pacienteId}`);
      const conver: MedicalOrderPrescription | null = data
        ? JSON.parse(data)
        : null;
      if (conver && conver.id?.toString === store.id) {
        return conver;
      }
      return null;
    },
  })),

  withHooks({
    onInit(store) {
      effect(() => {
        const pacienteId = store.pacienteId();
        if (pacienteId) {
          const mopData = localStorage.getItem(`${keys.mop}${pacienteId}`);
          const MOPrescriptionTemp = mopData ? JSON.parse(mopData) : null;

          patchState(store, {
            MOPrescriptionTemp,
          });
        }
      });
    },
  })
);

import { effect, inject } from '@angular/core';
import { UuidService } from '@core/shared/service/uuid.service';
import { MedicalOrderExamination } from '@core/shared/types';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { keys } from 'src/app/features/auth/const/keys.const';

type MOEState = {
  id: null | string;
  pacienteId: number | null;
  MOExaminations: MedicalOrderExamination[];
  MOExamination: MedicalOrderExamination | null;
};

export const MOEStateInitial: MOEState = {
  id: '',
  pacienteId: null,
  MOExaminations: [],
  MOExamination: null,
};

export const MedicalOrderExaminationStore = signalStore(
  { providedIn: 'root' },

  withState(MOEStateInitial),
  withMethods((store, uuidService = inject(UuidService)) => ({
    resetStore() {
      patchState(store, MOEStateInitial);
    },
    deleteLocalMOETemp() {
      const pacienteID = store.pacienteId();
      this.resetMOEtemp();
      localStorage.removeItem(`${keys.moe}${pacienteID}`);
    },
    setPacienteID(pacienteID: number) {
      patchState(store, { pacienteId: pacienteID });
    },
    resetMOE() {
      patchState(store, { MOExamination: MOEStateInitial.MOExamination });
    },
    resetMOEtemp: () => {
      patchState(store, { MOExaminations: MOEStateInitial.MOExaminations });
    },
    setMOExamination: (motTemp: MedicalOrderExamination) => {
      patchState(store, { MOExamination: motTemp });
    },
    setID: (id: string) => {
      patchState(store, { id: id });
    },
    updateMOExamination: (newData: MedicalOrderExamination) => {
      try {
        const pacienteId = store.pacienteId();
        if (!pacienteId) throw Error('no hay paciente');
        const id = store.id();
        const data = localStorage.getItem(`${keys.moe}${pacienteId}`);
        var datos: MedicalOrderExamination[] | [] = JSON.parse(data ?? '[]');
        var array: MedicalOrderExamination[];
        if (datos.length > 0 && id) {
          array = datos.filter((e) => e.id?.toString() !== id.toString());
          newData.id = id;
          array.push(newData);
        } else {
          newData.id = uuidService.getUuid();
          array = Array.isArray(datos) ? datos : [];
          array.push(newData);
        }
        patchState(store, { MOExaminations: array });
        localStorage.setItem(`${keys.moe}${pacienteId}`, JSON.stringify(array));
        return true;
      } catch (error) {
        throw error;
      }
    },
    deleteMOExamination() {
      try {
        const pacienteId = store.pacienteId();
        const id = store.id();

        if (!pacienteId || !id) throw Error('no hay paciente');

        const data = localStorage.getItem(`${keys.moe}${pacienteId}`);
        if (!data) return false;

        const array: MedicalOrderExamination[] = JSON.parse(data);
        const datos = array.filter((e) => e.id?.toString() !== id.toString());

        patchState(store, { MOExaminations: datos });
        localStorage.setItem(`${keys.moe}${pacienteId}`, JSON.stringify(datos));

        return true;
      } catch (error) {
        throw error;
      }
    },

    getMOEtxaminationTemp(): MedicalOrderExamination[] | null {
      const pacienteId = store.pacienteId();
      var mot = localStorage.getItem(`${keys.moe}${pacienteId}`);
      return mot ? JSON.parse(mot) : null;
    },
  })),

  withHooks({
    onInit(store) {
      effect(() => {
        const pacienteId = store.pacienteId();
        if (pacienteId) {
          const moeData = localStorage.getItem(`${keys.moe}${pacienteId}`);
          const MOExaminations = moeData ? JSON.parse(moeData) : null;

          patchState(store, {
            MOExaminations,
          });
        }
      });
    },
  })
);

import { effect, inject } from '@angular/core';
import { UuidService } from '@core/shared/service/uuid.service';
import { MedicalOrderTreatment } from '@core/shared/types';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { keys } from 'src/app/features/auth/const/keys.const';

type MOTState = {
  id: string | null;
  pacienteId: number | null;
  MOTreatments: MedicalOrderTreatment[];
  MOTreatment: MedicalOrderTreatment | null;
};

export const MOTStateInitial: MOTState = {
  id: '',
  pacienteId: null,
  MOTreatments: [],
  MOTreatment: null,
};

export const MedicalOrderTratamientoStore = signalStore(
  { providedIn: 'root' },

  withState(MOTStateInitial),
  withMethods((store, uuidService = inject(UuidService)) => ({
    resetStore() {
      patchState(store, MOTStateInitial);
    },
    deleteLocalMOTTemp() {
      const pacienteID = store.pacienteId();
      this.resetMOTtemp();
      localStorage.removeItem(`${keys.mot}${pacienteID}`);
    },
    setPacienteID(pacienteID: number) {
      patchState(store, { pacienteId: pacienteID });
    },
    resetMOTtemp: () => {
      patchState(store, { MOTreatments: MOTStateInitial.MOTreatments });
    },
    resetMOT() {
      patchState(store, { MOTreatment: MOTStateInitial.MOTreatment });
    },
    setMOTtreatment: (motTemp: MedicalOrderTreatment) => {
      patchState(store, { MOTreatment: motTemp });
    },
    setID: (id: string) => {
      patchState(store, { id: id });
    },

    updateMOTreatmentLocal: (newData: MedicalOrderTreatment) => {
      try {
        const pacienteId = store.pacienteId();
        if (!pacienteId) throw Error('no hay paciente');
        const id = store.id();
        const data = localStorage.getItem(`${keys.mot}${pacienteId}`);
        var datos: MedicalOrderTreatment[] | [] = JSON.parse(data ?? '[]');
        var array: MedicalOrderTreatment[];
        if (datos.length > 0 && id) {
          array = datos.filter((e) => e.id?.toString() !== id.toString());
          newData.id = id;
          array.push(newData);
        } else {
          newData.id = uuidService.getUuid();
          array = Array.isArray(datos) ? datos : [];
          array.push(newData);
        }
        patchState(store, { MOTreatments: array });
        localStorage.setItem(`${keys.mot}${pacienteId}`, JSON.stringify(array));
        return true;
      } catch (error) {
        throw error;
      }
    },
    deleteMOTreatmentLocal() {
      try {
        const pacienteId = store.pacienteId();
        const id = store.id();

        if (!pacienteId || !id) throw Error('no hay paciente');

        const data = localStorage.getItem(`${keys.mot}${pacienteId}`);
        if (!data) return false;

        const array: MedicalOrderTreatment[] = JSON.parse(data);
        const datos = array.filter((e) => e.id?.toString() !== id.toString());

        patchState(store, { MOTreatments: datos });
        localStorage.setItem(`${keys.mot}${pacienteId}`, JSON.stringify(datos));

        return true;
      } catch (error) {
        throw error;
      }
    },

    getMOTtreatmentLocal(): MedicalOrderTreatment[] | null {
      const pacienteId = store.pacienteId();
      var mot = localStorage.getItem(`${keys.mot}${pacienteId}`);
      return mot ? JSON.parse(mot) : null;
    },
  })),

  withHooks({
    onInit(store) {
      effect(() => {
        const pacienteId = store.pacienteId();
        if (pacienteId) {
          const motData = localStorage.getItem(`${keys.mot}${pacienteId}`);
          const MOTreatments = motData ? JSON.parse(motData) : null;

          patchState(store, {
            MOTreatments,
          });
        }
      });
    },
  })
);

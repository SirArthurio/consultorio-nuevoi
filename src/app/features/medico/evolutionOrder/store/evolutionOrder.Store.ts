import { DestroyRef, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { debounceTime, filter, firstValueFrom } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { DTOEvolutionRecordReceive, EvolutionRecord } from '@core/shared/types';
import { valoresOriginales } from '../const/evolutionOrder-valoresOriginales.const';
import { keys } from 'src/app/features/auth/const/keys.const';
import { AuthStore } from 'src/app/features/auth/store/auth.store';
import { EvolutionOrderService } from '../service/evolution-order.service';
type evolutionOrderValue = {
  esNuevo: boolean;
  idEvolution: number | null;
  evolution: DTOEvolutionRecordReceive | null;
  localEvolution: Partial<EvolutionRecord> | null;
  existenEvolutions: boolean;
  mostrarRegistrarMO: boolean;
  valoresOriginales: DTOEvolutionRecordReceive;
};

const evolutionOrderInitialValue: evolutionOrderValue = {
  esNuevo: false,
  idEvolution: null,
  evolution: null,
  localEvolution: null,
  existenEvolutions: false,
  mostrarRegistrarMO: false,
  valoresOriginales: valoresOriginales,
};

export const EvolutionOrderStore = signalStore(
  { providedIn: 'root' },
  withState(evolutionOrderInitialValue),
  withMethods(
    (
      store,
      destroyRef = inject(DestroyRef),
      authStore = inject(AuthStore),
      evolutionOrderService = inject(EvolutionOrderService)
    ) => ({
      resetStates() {
        patchState(store, evolutionOrderInitialValue);
      },
      initializeAutoSave(formGroup: FormGroup) {
        const sub = formGroup.valueChanges
          .pipe(
            debounceTime(500),
            filter(() => formGroup.valid),
            takeUntilDestroyed(destroyRef)
          )
          .subscribe((value) => {
            this.updateHistoriaLocal(value);
          });

        return () => sub.unsubscribe();
      },

      deleteEvolutionLocal() {
        const pacienteId = authStore.user()?.id;
        if (pacienteId) {
          localStorage.removeItem(`evolution${pacienteId}`);
        }
        patchState(store, { evolution: null });
      },
      setExistenEvolutions(nuevo: boolean) {
        patchState(store, { existenEvolutions: nuevo });
      },
      setNuevo(nuevo: boolean) {
        patchState(store, { esNuevo: nuevo });
      },
      setValoresOriginales(valoresOriginales: DTOEvolutionRecordReceive) {
        patchState(store, { valoresOriginales });
      },
      setEvolution(evolution: DTOEvolutionRecordReceive) {
        patchState(store, { evolution });
      },
      resetEvolution() {
        patchState(store, { evolution: evolutionOrderInitialValue.evolution });
      },
      resetValoresOriginales() {
        patchState(store, {
          valoresOriginales: evolutionOrderInitialValue.valoresOriginales,
        });
      },

      async createEvolutionOrder(EvolutionRecord: EvolutionRecord, id: number) {
        try {
          const data = await firstValueFrom(
            evolutionOrderService.postEvolutionRecord(EvolutionRecord, id)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      async deleteEvolutionOrder(id: number) {
        try {
          const data = await firstValueFrom(
            evolutionOrderService.deleteEvolutionRercord(id)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      // async ultimaEvolucion(cedula: string) {
      //   try {
      //     const data = await this.getEvolutionOrderByDocumentPatient(cedula);
      //     if (!data) throw Error;
      //     if (!data.data) return null;

      //     return data.data.page[0];
      //   } catch (error) {
      //     throw error;
      //   }
      // },
      async getEvolutionOrderByDocumentPatient(cedula: string) {
        try {
          const data = await firstValueFrom(
            evolutionOrderService.getEvolutionRecordByPaciente(cedula)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      async getEvolutionOrderByiD(id: number) {
        try {
          const data = await firstValueFrom(
            evolutionOrderService.getEvolutionRecordById(id)
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      async getEvolutionOrders() {
        try {
          const data = await firstValueFrom(
            evolutionOrderService.getEvolutionRecords()
          );
          return data;
        } catch (error) {
          throw error;
        }
      },
      updateHistoriaLocal(datos: DTOEvolutionRecordReceive) {
        try {
          const pacienteId = authStore.user()?.id;
          if (!pacienteId) return;
          localStorage.setItem(
            `${keys.evolucion}${pacienteId}`,
            JSON.stringify(datos)
          );
          patchState(store, { evolution: datos });
        } catch (error) {
          throw error;
        }
      },
    })
  ),
  withHooks({
    onInit(store, authStore = inject(AuthStore)) {
      const pacienteId = authStore.user()?.id;
      if (!pacienteId) return;
      patchState(store, {
        localEvolution: null,
        esNuevo: false,
      });
      const data = localStorage.getItem(`${keys.evolucion}${pacienteId}`);
      if (data) {
        const localEvolution: Partial<EvolutionRecord> = JSON.parse(data);
        patchState(store, {
          localEvolution,
          esNuevo: true,
        });
      }
    },

    onDestroy(store) {
      store.resetStates();
    },
  })
);

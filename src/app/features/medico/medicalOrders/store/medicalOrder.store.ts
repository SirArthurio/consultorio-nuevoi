import { inject } from '@angular/core';
import {
  MedicalOrder,
  MedicalOrderExamination,
  MedicalOrderPrescription,
  MedicalOrderTreatment,
} from '@core/shared/types';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { MedicalHistoryService } from '../../examenes/service/medicalHistory.service';
import { firstValueFrom } from 'rxjs';
import { MedicalOrderService } from '../service/medical-order.service';

type medicalOrderValue = {
  medicalOrder: MedicalOrder | null;
  medicalOrders: MedicalOrder[];
  medicalOrderTratamiento: MedicalOrderTreatment | null;
  medicalOrderPrescripcion: MedicalOrderPrescription | null;
  medicalOrderExaminacion: MedicalOrderExamination | null;
};

const medicalOrderStoreInitialValue: medicalOrderValue = {
  medicalOrder: null,
  medicalOrders: [],
  medicalOrderExaminacion: null,
  medicalOrderTratamiento: null,
  medicalOrderPrescripcion: null,
};

export const MedicalOrderStore = signalStore(
  { providedIn: 'root' },
  withState(medicalOrderStoreInitialValue),
  withMethods((store, medicalOrderService = inject(MedicalOrderService)) => ({
    //sets
    setMedicalOrder(medicalOrder: MedicalOrder) {
      patchState(store, { medicalOrder });
    },
    setMedicalOrders(medicalOrders: MedicalOrder[]) {
      patchState(store, { medicalOrders });
    },
    setMedicalOrderTratamiento(medicalOrderTratamiento: MedicalOrderTreatment) {
      patchState(store, { medicalOrderTratamiento });
    },
    setMedicalOrderPrescripcion(
      medicalOrderPrescripcion: MedicalOrderPrescription
    ) {
      patchState(store, { medicalOrderPrescripcion });
    },
    setMedicalOrderExaminacion(
      medicalOrderExaminacion: MedicalOrderExamination
    ) {
      patchState(store, { medicalOrderExaminacion });
    },

    //resets
    resetMedicalOrder() {
      patchState(store, {
        medicalOrder: medicalOrderStoreInitialValue.medicalOrder,
      });
    },
    resetMedicalOrders() {
      patchState(store, {
        medicalOrders: medicalOrderStoreInitialValue.medicalOrders,
      });
    },
    resetMedicalOrderTratamiento() {
      patchState(store, {
        medicalOrderTratamiento:
          medicalOrderStoreInitialValue.medicalOrderTratamiento,
      });
    },
    resetMedicalOrderPrescripcion() {
      patchState(store, {
        medicalOrderPrescripcion:
          medicalOrderStoreInitialValue.medicalOrderPrescripcion,
      });
    },
    resetMedicalOrderExaminacion() {
      patchState(store, {
        medicalOrderExaminacion:
          medicalOrderStoreInitialValue.medicalOrderExaminacion,
      });
    },
    async createMedicalOrderTratamiento(
      medicalOrderTreatment: MedicalOrderTreatment,
      idEvo: number
    ) {
      try {
        const data = await firstValueFrom(
          medicalOrderService.CrearMedicalOrderTreatment(
            medicalOrderTreatment,
            idEvo
          )
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
    async createMedicalOrderPrescripcion(
      medicalOrderPrescription: MedicalOrderPrescription,
      idEvo: number
    ) {
      try {
        const data = await firstValueFrom(
          medicalOrderService.CrearMedicalOrderPrescription(
            medicalOrderPrescription,
            idEvo
          )
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
    async createMedicalOrderExaminacion(
      medicalOrderExamination: MedicalOrderExamination,
      idEvo: number
    ) {
      try {
        const data = await firstValueFrom(
          medicalOrderService.CrearMedicalOrderExamination(
            medicalOrderExamination,
            idEvo
          )
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
    async getOrdenesByEvolution(idEvo: number) {
      try {
        const data = await firstValueFrom(
          medicalOrderService.GetOrdenesByEvolution(idEvo)
        );
        return data;
      } catch (error) {
        throw error;
      }
    },
  }))
);

import { Injectable, inject } from '@angular/core';
import {
  MedicalOrderExamination,
  MedicalOrderTreatment,
  MedicalOrderPrescription,
  EvolutionRecord,
  DTOEvolutionRecordReceive,
} from '@core/shared/types';
import { Observable, tap, catchError } from 'rxjs';
import { EvolutionOrderService } from '../../evolutionOrder/service/evolution-order.service';
import { MedicalOrderPrescriptionStore } from '../../medicalOrders/medicalOrder-Prescripcion/store/medicalOrder-prescipcion.store';
import { MedicalOrderTratamientoStore } from '../../medicalOrders/medicalOrder-Tratamiento/store/medicalOrder-tratamiento.store';
import { MedicalOrderExaminationStore } from '../../medicalOrders/medicalOrder-Examinacion/store/medicalOrder-examination.store';
import { EvolutionOrderStore } from '../../evolutionOrder/store/evolutionOrder.Store';
import { ContentResponse } from '@core/shared/types/data-response-interface';
import { MedicalOrderStore } from '../../medicalOrders/store/medicalOrder.store';

@Injectable({
  providedIn: 'root',
})
export class UnionEvolutionMedicalService {
  medicalOrderExamination: MedicalOrderExamination[] | null = null;
  medicalOrderTreatment: MedicalOrderTreatment[] | null = null;
  medicalOrderPrescription: MedicalOrderPrescription | null = null;
  idEvo: number | null = null;
  medicalOrderStore = inject(MedicalOrderStore);
  storeMOP = inject(MedicalOrderPrescriptionStore);
  storeMOT = inject(MedicalOrderTratamientoStore);
  storeMOE = inject(MedicalOrderExaminationStore);
  evolutionStore = inject(EvolutionOrderStore);
  constructor() {}

  async crearEvolutionOrder(
    evolution: EvolutionRecord,
    id: number
  ): Promise<ContentResponse<DTOEvolutionRecordReceive>> {
    try {
      const data = await this.evolutionStore.createEvolutionOrder(
        evolution,
        id
      );

      if (!data) throw Error;
      this.idEvo = data.data.id!;
      console.log(this.idEvo);
      this.obtenerValoresMedicalOrders(id);
      this.eliminarValoresMedicalOrders(id);
      return data;
    } catch (error) {
      this.eliminarValoresMedicalOrders(id);
      this.rollbackEvolutionRecord;
      console.error('No se pudo crear EvolutionRecord');
      throw error;
    }
  }

  obtenerValoresMedicalOrders(id: number) {
    if (this.idEvo) {
      const moE = localStorage.getItem(`mo-e${id}`);
      this.medicalOrderExamination = moE ? JSON.parse(moE) : null;

      const moT = localStorage.getItem(`mo-t${id}`);
      this.medicalOrderTreatment = moT ? JSON.parse(moT) : null;

      const moP = localStorage.getItem(`mo-p${id}`);
      this.medicalOrderPrescription = moP ? JSON.parse(moP) : null;

      this.validarValoresMedicalOrders();
    }
  }

  eliminarValoresMedicalOrders(id: number) {
    localStorage.removeItem(`mo-e${id}`);
    localStorage.removeItem(`mo-p${id}`);
    localStorage.removeItem(`mo-t${id}`);
    this.storeMOP.deleteLocalMOPTemp();
    this.storeMOT.deleteLocalMOTTemp();
    this.storeMOE.deleteLocalMOETemp();
  }

  validarValoresMedicalOrders() {
    const tasks: (() => Promise<any>)[] = [];
    let exito: boolean = false;
    if (
      this.medicalOrderExamination &&
      Array.isArray(this.medicalOrderExamination) &&
      this.idEvo
    ) {
      this.medicalOrderExamination.forEach((examination) => {
        delete examination.id;
        tasks.push(() =>
          this.sendWithDelay(
            () =>
              this.medicalOrderStore.createMedicalOrderExaminacion(
                examination,
                this.idEvo!
              ),
            300,
            'Examen'
          )
        );
      });
    }

    if (
      this.medicalOrderTreatment &&
      Array.isArray(this.medicalOrderTreatment)
    ) {
      this.medicalOrderTreatment.forEach((treatment) => {
        delete treatment.id;
        delete treatment.treatment.treatmentTypeName;
        tasks.push(() =>
          this.sendWithDelay(
            () =>
              this.medicalOrderStore.createMedicalOrderTratamiento(
                treatment!,
                this.idEvo!
              ),

            400,
            'Tratamiento'
          )
        );
      });
    }

    if (this.medicalOrderPrescription) {
      delete this.medicalOrderPrescription.id;
      this.medicalOrderPrescription.prescription.prescriptionMedicationItems.forEach(
        (prescripcion) => {
          delete prescripcion.medicationName;
        }
      );
      tasks.push(() =>
        this.sendWithDelay(
          () =>
            this.medicalOrderStore.createMedicalOrderPrescripcion(
              this.medicalOrderPrescription!,
              this.idEvo!
            ),
          500,
          'Prescripción'
        )
      );
    }
    tasks
      .reduce((prev, task) => prev.then(() => task()), Promise.resolve())
      .then(() => {
        exito = true;
        return exito;
      })
      .catch((err) => {
        console.error('Error en la creación de las órdenes', err);
        this.rollbackEvolutionRecord();

        throw err;
      });
  }

  sendWithDelay(
    requestFn: () => Promise<any>,
    delay: number,
    tipo: string
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Enviando ${tipo} después de ${delay} ms`);
        requestFn()
          .then((res) => {
            if (res.statusCode !== 201) {
              console.warn(`${tipo} falló, iniciando rollback...`);
              reject(new Error(`${tipo} falló`));
            } else {
              console.log(`${tipo} creada correctamente`);
              resolve(res);
            }
          })
          .catch((err) => {
            console.error(`Error al enviar ${tipo}`, err);
            reject(err);
          });
      }, delay);
    });
  }

  async rollbackEvolutionRecord() {
    try {
      const data = await this.evolutionStore.deleteEvolutionOrder(this.idEvo!);
      if (!data) throw Error;
      return true;
    } catch (error) {
      return false;
    }
  }
}

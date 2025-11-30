import { inject } from '@angular/core';
import { Doctor, DTODoctor, DTOEditDoctor } from '@core/shared/types';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { MedicoService } from '../service/medico.service';
import { firstValueFrom } from 'rxjs';
import { QueryClient } from '@tanstack/angular-query-experimental';
import { DoctorPayload } from '../models/payloads/medico-payload';
import { keys } from '@core/shared/constants';

type medicoStoreValue = {
  medico: DTODoctor | null;
  medicos: DTODoctor[];
};

const medicoStoreInitialValue: medicoStoreValue = {
  medico: null,
  medicos: [],
};

export const medicoStore = signalStore(
  { providedIn: 'root' },
  withState(medicoStoreInitialValue),
  withMethods(
    (
      store,
      medicoService = inject(MedicoService),
      queryClient = inject(QueryClient)
    ) => ({
      setMedico(medico: DTODoctor) {
        patchState(store, { medico });
      },
      setMedicos(medicos: DTODoctor[]) {
        patchState(store, { medicos });
      },
      resetMedico() {
        patchState(store, { medico: medicoStoreInitialValue.medico });
      },
      resetMedicos() {
        patchState(store, { medicos: medicoStoreInitialValue.medicos });
      },
      invalidateQuerieMedico() {
        queryClient.invalidateQueries({ queryKey: [keys.medico] });
      },
      createMedico(medico: DoctorPayload) {
        try {
          this.invalidateQuerieMedico();
          const data = firstValueFrom(medicoService.createDoctor(medico));
          return data;
        } catch (error) {
          throw error;
        }
      },
      getMedico(documento: number) {
        try {
          const data = firstValueFrom(medicoService.getDoctor(documento));
          return data;
        } catch (error) {
          throw error;
        }
      },
      async getAllMedicos(page: number, filtro: string) {
        try {
          console.log('se hizo la consulta');
          const data = await firstValueFrom(medicoService.getAllDoctors(page));
          return data;
        } catch (error) {
          throw error;
        }
      },
      editMedico(doctorEdit: DTOEditDoctor, id: number) {
        try {
          console.log('se va a editar: ', doctorEdit, 'al doc: ', id);
          this.invalidateQuerieMedico();
          const data = firstValueFrom(medicoService.editDoctor(doctorEdit, id));
          return data;
        } catch (error) {
          throw error;
        }
      },
      getEspecialidad() {
        try {
          const data = firstValueFrom(medicoService.getSpecialties());
          return data;
        } catch (error) {
          throw error;
        }
      },
    })
  )
);

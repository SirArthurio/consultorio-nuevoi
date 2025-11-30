import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  MedicalOrder,
  MedicalOrderExamination,
  MedicalOrderPrescription,
  MedicalOrderTreatment,
} from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MedicalOrderService {
  private API = environment.api;
  private http = inject(HttpClient);

  GetOrdenesByEvolution(
    id: number
  ): Observable<ContentResponsePaginated<MedicalOrder[]>> {
    return this.http
      .get<ContentResponsePaginated<MedicalOrder[]>>(
        `${this.API}/medical-orders/get-all-by-evolution-record/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  GetOrdenes(): Observable<MedicalOrder[]> {
    return this.http
      .get<MedicalOrder[]>(`${this.API}/medical-orders`)
      .pipe(catchError((error) => throwError(() => error)));
  }

  CreateMedicalOrder(
    order: MedicalOrder
  ): Observable<ContentResponse<MedicalOrder>> {
    return this.http
      .post<ContentResponse<MedicalOrder>>(
        `${this.API}/medical-orders/create`,
        order
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  CrearMedicalOrderExamination(
    medicalOrderExamination: MedicalOrderExamination,
    idEvo: number
  ): Observable<ContentResponse<MedicalOrderExamination>> {
    return this.http
      .post<ContentResponse<MedicalOrderExamination>>(
        `${this.API}/medical-orders/create-type-examination/${idEvo}`,
        medicalOrderExamination
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  CrearMedicalOrderTreatment(
    medicalOrderTreatment: MedicalOrderTreatment,
    idEvo: number
  ): Observable<ContentResponse<MedicalOrderTreatment>> {
    return this.http
      .post<ContentResponse<MedicalOrderTreatment>>(
        `${this.API}/medical-orders/create-type-treatment/${idEvo}`,
        medicalOrderTreatment
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  CrearMedicalOrderPrescription(
    medicalOrderPrescription: MedicalOrderPrescription,
    idEvo: number
  ): Observable<ContentResponse<MedicalOrderPrescription>> {
    return this.http
      .post<ContentResponse<MedicalOrderPrescription>>(
        `${this.API}/medical-orders/create-type-prescription/${idEvo}`,
        medicalOrderPrescription
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

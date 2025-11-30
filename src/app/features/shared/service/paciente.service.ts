import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { DTOPatient } from '@core/shared/types/User/Patient/DTOPatient';
import { DTOPatientEdit } from '@core/shared/types/User/Patient/DTOPatientEdit';
import { DTOReceivePatient } from '@core/shared/types/User/Patient/DTOReceivePatient';
import { environment } from '@environments/environment';
import { Observable, catchError, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private API = environment.api;
  private http = inject(HttpClient);

  GetPatient(
    documentNumber: string
  ): Observable<ContentResponse<DTOReceivePatient>> {
    return this.http
      .get<ContentResponse<DTOReceivePatient>>(
        `${this.API}/patients/get/${documentNumber}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  GetAllPatients(
    page: number
  ): Observable<ContentResponsePaginated<DTOReceivePatient[]>> {
    var params = new HttpParams();
    params = params.append('page', page);

    return this.http
      .get<ContentResponsePaginated<DTOReceivePatient[]>>(
        `${this.API}/patients/get-all`,
        {
          params,
        }
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  CreatePatient(
    Patient: DTOPatient
  ): Observable<ContentResponse<DTOReceivePatient>> {
    return this.http
      .post<ContentResponse<DTOReceivePatient>>(
        `${this.API}/patients/create`,
        Patient
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  EditPatient(
    patient: DTOPatientEdit,
    id: number
  ): Observable<ContentResponse<DTOReceivePatient>> {
    return this.http
      .patch<ContentResponse<DTOReceivePatient>>(
        `${this.API}/patients/update-affiliation/${id}`,
        patient
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContentResponse } from '@core/shared/types/data-response-interface';
import { DTOPatient } from '@core/shared/types/User/Patient/DTOPatient';
import { DTOPatientEdit } from '@core/shared/types/User/Patient/DTOPatientEdit';
import { DTOReceivePatient } from '@core/shared/types/User/Patient/DTOReceivePatient';
import { environment } from '@environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private API = environment.api;
  private prefix = `${this.API}/patient`;
  private http = inject(HttpClient);

  getPatient(
    documentNumber: string
  ): Observable<ContentResponse<DTOReceivePatient>> {
    return this.http
      .get<ContentResponse<DTOReceivePatient>>(
        `${this.prefix}/get/${documentNumber}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  getAllPatients(page: number): Observable<ContentResponse<DTOReceivePatient>> {
    var params = new HttpParams();

    params = params.set('page', page);

    return this.http
      .get<ContentResponse<DTOReceivePatient>>(`${this.prefix}/get-all`, {
        params,
      })
      .pipe(catchError((error) => throwError(() => error)));
  }

  createPatient(
    Patient: DTOPatient
  ): Observable<ContentResponse<DTOReceivePatient>> {
    return this.http
      .post<ContentResponse<DTOReceivePatient>>(
        `${this.prefix}/create`,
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
        `${this.prefix}/update-affiliation/${id}`,
        patient
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  DTODoctor,
  Doctor,
  specialty,
  DTOEditDoctor,
} from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { Observable, catchError, throwError, map, tap } from 'rxjs';
import { DoctorPayload } from '../models/payloads/medico-payload';

@Injectable({
  providedIn: 'root',
})
export class MedicoService {
  API = environment.api;
  constructor(private http: HttpClient) {}

  getAllDoctors(
    page?: number
  ): Observable<ContentResponsePaginated<DTODoctor[]>> {
    var param = new HttpParams();
    if (page !== undefined) {
      param = param.set('page', page.toString());
    }
    return this.http
      .get<ContentResponsePaginated<DTODoctor[]>>(`${this.API}/doctors/get-all`)
      .pipe(catchError((error) => throwError(() => error)));
  }
  createDoctor(Doctor: DoctorPayload): Observable<ContentResponse<DTODoctor>> {
    return this.http
      .post<ContentResponse<DTODoctor>>(`${this.API}/doctors/create`, Doctor)
      .pipe(catchError((error) => throwError(() => error)));
  }
  getDoctor(document_number: number): Observable<ContentResponse<DTODoctor>> {
    return this.http
      .get<ContentResponse<DTODoctor>>(
        `${this.API}/doctors/get/${document_number}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
  getSpecialties(): Observable<ContentResponse<specialty[]>> {
    return this.http
      .get<ContentResponse<specialty[]>>(`${this.API}/specialties/get-all`)
      .pipe(catchError((error) => throwError(() => error)));
  }
  editDoctor(
    doctor: DTOEditDoctor,
    id: number
  ): Observable<ContentResponse<DTODoctor>> {
    return this.http
      .patch<ContentResponse<DTODoctor>>(
        `${this.API}/doctors/update-specialty/${id}`,
        doctor
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

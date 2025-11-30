import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DtoMedicalHistoryReceive, MedicalHistory } from '@core/shared/types';
import { ContentResponse } from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { Observable, map, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MedicalHistoryService {
  private API = environment.api;
  private prefix = `${this.API}/medical-histories`;
  constructor(private http: HttpClient) {}

  CreateHistory(id: number): Observable<ContentResponse<MedicalHistory>> {
    return this.http
      .post<ContentResponse<MedicalHistory>>(`${this.prefix}/create/${id}`, {})
      .pipe(catchError((error) => throwError(() => error)));
  }
  GetHistoryByDocument(
    document: string
  ): Observable<ContentResponse<DtoMedicalHistoryReceive>> {
    return this.http
      .get<ContentResponse<DtoMedicalHistoryReceive>>(
        `${this.prefix}/get-by-patient/${document}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

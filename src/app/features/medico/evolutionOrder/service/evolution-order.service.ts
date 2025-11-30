import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DTOEvolutionRecordReceive, EvolutionRecord } from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EvolutionOrderService {
  private API = environment.api;
  private http = inject(HttpClient);

  getEvolutionRecordByPaciente(
    id: string
  ): Observable<ContentResponsePaginated<DTOEvolutionRecordReceive[]>> {
    return this.http
      .get<ContentResponsePaginated<DTOEvolutionRecordReceive[]>>(
        `${this.API}/evolution-records/get-all/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  getEvolutionRecordById(
    id: number
  ): Observable<ContentResponse<DTOEvolutionRecordReceive>> {
    return this.http
      .get<ContentResponse<DTOEvolutionRecordReceive>>(
        `${this.API}/evolution-records/get/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  postEvolutionRecord(
    EvolutionRecord: EvolutionRecord,
    id: number
  ): Observable<ContentResponse<DTOEvolutionRecordReceive>> {
    return this.http
      .post<ContentResponse<DTOEvolutionRecordReceive>>(
        `${this.API}/evolution-records/create/${id}`,
        EvolutionRecord
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  getEvolutionRecords(): Observable<
    ContentResponsePaginated<DTOEvolutionRecordReceive[]>
  > {
    return this.http
      .get<any>(`${this.API}/medical-histories/get-histories`)
      .pipe(catchError((error) => throwError(() => error)));
  }

  deleteEvolutionRercord(
    id: number
  ): Observable<ContentResponse<DTOEvolutionRecordReceive>> {
    return this.http
      .delete<ContentResponse<DTOEvolutionRecordReceive>>(
        `${this.API}/evolution-records/delete/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

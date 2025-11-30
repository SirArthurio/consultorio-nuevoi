import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DTOEvolutionRecordReceive, EvolutionRecord } from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { Observable, map, catchError, throwError, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EvolutionOrderService {
  API = environment.api;

  constructor(private http: HttpClient) {}
  async getLastEvolutionRecordByPaciente(
    id: number
  ): Promise<DTOEvolutionRecordReceive | null> {
    const data = await firstValueFrom(this.getEvolutionRecordByPaciente(id));
    console.log('llega eso:', data);
    if (!data) return null;

    if (data.length === 0) {
      console.warn('No hay registros de evolución');
      return null;
    }

    const sorted = [...data].sort(
      (a, b) =>
        new Date(b.createdAt ?? 0).getTime() -
        new Date(a.createdAt ?? 0).getTime()
    );

    return sorted[0];
  }

  getEvolutionRecordByPaciente(
    id: number
  ): Observable<DTOEvolutionRecordReceive[]> {
    return this.http
      .get<DTOEvolutionRecordReceive[]>(
        `${this.API}/evolution-records/get-all/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
  getEvolutionRecordById(id: number): Observable<DTOEvolutionRecordReceive> {
    return this.http
      .get<ContentResponse<DTOEvolutionRecordReceive>>(
        `${this.API}/evolution-records/get/${id}`
      )
      .pipe(
        map((response) => {
          console;
          return response.data;
        }),
        catchError((error) => throwError(() => error))
      );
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

  getEvolutionRecords(): Observable<DTOEvolutionRecordReceive> {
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
      .pipe(
        map((data) => {
          return data;
        }),
        catchError((error) => throwError(() => error))
      );
  }
}

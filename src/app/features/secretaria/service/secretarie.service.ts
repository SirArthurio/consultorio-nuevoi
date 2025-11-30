import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { DTOReceiveSecretarie, Secretarie } from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SecreatariesService {
  API = environment.api;
  http = inject(HttpClient);

  GetSecreataries(
    page?: number
  ): Observable<ContentResponsePaginated<DTOReceiveSecretarie[]>> {
    var params = new HttpParams();
    if (page !== undefined) {
      params = params.set('page', page?.toString());
    }

    return this.http
      .get<ContentResponsePaginated<DTOReceiveSecretarie[]>>(
        `${this.API}/secretaries/get-all`,
        { params }
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
  GetSecretarie(id: number) {
    return this.http
      .get<ContentResponsePaginated<DTOReceiveSecretarie>>(
        `${this.API}/secretaries/get/${id}`
      )
      .pipe(catchError((error) => throwError(() => error)));
  }

  CreateSecreataries(
    secreataries: Secretarie
  ): Observable<ContentResponse<DTOReceiveSecretarie>> {
    return this.http
      .post<ContentResponse<DTOReceiveSecretarie>>(
        `${this.API}/secretaries/create`,
        secreataries
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
}

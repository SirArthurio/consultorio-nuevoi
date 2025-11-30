import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DTOEps, EPS } from '@core/shared/types';
import {
  ContentResponse,
  ContentResponsePaginated,
} from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EPSService {
  API = environment.api;
  constructor(private http: HttpClient) {}
  getAllEPS(): Observable<ContentResponsePaginated<EPS[]>> {
    return this.http
      .get<ContentResponsePaginated<EPS[]>>(`${this.API}/eps/get-all`)
      .pipe(catchError((error) => throwError(() => error)));
  }
  createEPS(eps: EPS): Observable<ContentResponse<DTOEps>> {
    console.log('eps service:', eps);
    return this.http
      .post<ContentResponse<DTOEps>>(`${this.API}/eps/create`, eps)
      .pipe(catchError((error) => throwError(() => error)));
  }
}

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { diagnosis } from '@core/shared/types';
import { ContentResponse } from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { firstValueFrom, map, Observable } from 'rxjs';
import { Diagnostico, DiagnosticoItem } from '../model';

@Injectable({
  providedIn: 'root',
})
export class DiagnosisReaderService {
  API = environment.api;
  constructor(private http: HttpClient) {}
  loadDiagnosticos(partialDescription: string): Promise<DiagnosticoItem[]> {
    const url = `${
      this.API
    }/icd/get-suggestions?searchTerm=${partialDescription.replace(/ /g, ' ')}`;
    return firstValueFrom(
      this.http.get<ContentResponse<DiagnosticoItem[]>>(url).pipe(
        map((response) => {
          console.log(response);
          return response.data;
        })
      )
    );
  }
}

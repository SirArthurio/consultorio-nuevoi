import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralCondition } from '@core/shared/types';
import { ContentResponse } from '@core/shared/types/data-response-interface';
import { environment } from '@environments/environment';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GeneralConditionService {
  API = environment.api;
  constructor(private http: HttpClient) {}

  GetAllGenearlCondition(): Observable<GeneralCondition[]> {
    return this.http
      .get<ContentResponse<GeneralCondition[]>>(
        `${this.API}/general-conditions/get-all`
      )
      .pipe(
        map((response) => {
          return response.data;
        }),
        catchError((error) => throwError(() => error))
      );
  }
}

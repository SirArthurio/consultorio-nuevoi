import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { loginResponseData, loginUserData } from '../models/login.type';
import { environment } from '@environments/environment';
import { currentUser } from '@core/shared/types/currentUser.type';
import { ContentResponse } from '@core/shared/types/data-response-interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private api = environment.api;
  private prefix = `${this.api}/auth`;

  Login(
    userData: loginUserData
  ): Observable<ContentResponse<loginResponseData>> {
    return this.http
      .post<ContentResponse<loginResponseData>>(
        `${this.prefix}/login`,
        userData
      )
      .pipe(catchError((error) => throwError(() => error)));
  }
  GetCurrentUser(): Observable<ContentResponse<currentUser>> {
    return this.http.get<ContentResponse<currentUser>>(
      `${this.prefix}/current-user`
    );
  }
}

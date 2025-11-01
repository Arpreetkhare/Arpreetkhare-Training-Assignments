import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable , inject } from '@angular/core';
import { Observable , tap, throwError } from 'rxjs';

import { AuthReq } from '../models/auth-req';
import { AuthRes } from '../models/auth-res';


@Injectable({
  providedIn: 'root'
})
export class SecurityApi {
  
  private _baseUrl = "http://localhost:9091/api";
  private _httpClient = inject(HttpClient)

  public authenticateCredentials(user:AuthReq):Observable<AuthRes> {
    return this._httpClient.post<AuthRes>(`${this._baseUrl}/users/authenticate` , user ,{
      headers:{
        'contnt-Type':'application/json'
      }
    }).pipe(tap({
      next:Response =>{
        if(Response.token){
        localStorage.setItem("token" , Response.token)
        localStorage.setItem("refreshToken" , Response.refreshToken)
        localStorage.setItem("role" , Response.role)
        localStorage.setItem("email" , Response.email)
        }
      }
  }))
}

refreshToken(): Observable<AuthRes> {
    const refreshToken = this.getRefreshToken();
    const email = localStorage.getItem('email');

    if (!refreshToken || !email) {
      console.warn('No refresh token or email available. Logging out.');
      this.logOut();
      return throwError(() => new Error('No refresh token available'));
    }

    return this._httpClient.post<AuthRes>(
      `${this._baseUrl}/users/refresh`,
      { email, refreshToken },
      {
        headers: new HttpHeaders({
          'Content-Type': 'application/json'
        })
      }
    ).pipe(
      tap(response => {
        // Update both tokens if available
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        if (response.refreshToken) {
          localStorage.setItem('refreshToken', response.refreshToken);
        }

        // Optional: log for debugging (remove in production)
        console.log('Token refreshed successfully:', response);
      }),
      // catchError(err => {
      //   console.error('Refresh token failed:', err);
      //   this.logout();
      //   return throwError(() => err);
      // })
    );
  }
  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }



  getToken():string | null{
    return localStorage.getItem('token');
  }

  getRole():string | null{
    return localStorage.getItem('role');
  }

  logOut():void{
    localStorage.clear();
  }
}

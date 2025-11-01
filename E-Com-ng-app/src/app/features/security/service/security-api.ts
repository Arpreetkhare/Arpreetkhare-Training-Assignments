import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { AuthRequest } from '../models/auth-request';
import { LoginReq } from '../models/login-req';

@Injectable({
  providedIn: 'root'
})
export class SecurityApi {
  
  private baseUrl = "http://localhost:9090/api/auth"
  private _httclient = inject(HttpClient);


  public registerUser(user:AuthRequest):Observable<AuthResponse>{
    return this._httclient.post<AuthResponse>(`${this.baseUrl}/register`, user , {
      headers:{
        'content-Type':'application/json'
      }
    }).pipe(tap({
      next:response=>{
        if(response.token){
        localStorage.setItem('token' , response.token);
        localStorage.setItem("role" , response.user.role)
        localStorage.setItem('user' , JSON.stringify(response.user));
        }
      }
    }))

  }

  public authentication(user:LoginReq):Observable<AuthResponse>{
    return this._httclient.post<AuthResponse>(`${this.baseUrl}/login`, user , {
      headers:{
        'content-Type':'application/json'
      }
    }).pipe(tap({
      next:response=>{
        console.log("response" ,response);
        console.log("user" ,response.user);
        console.log("role" ,response.user.role);


        if(response.token){
        localStorage.setItem('token' , response.token);
        localStorage.setItem("role" , response.user.role)
        localStorage.setItem('user' ,JSON.stringify(response.user));
        }
      }
    }))

  }

  getToken():string | null{
    return localStorage.getItem('token');
  }

  getRole():string{
    return localStorage.getItem('role') || '';
    
  }
  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  logOut():void{
    localStorage.clear();
  }
}

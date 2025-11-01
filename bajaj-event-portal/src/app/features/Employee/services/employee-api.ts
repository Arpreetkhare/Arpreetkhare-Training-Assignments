import { inject, Injectable } from '@angular/core';
import { Employee } from '../models/employee';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CudResponse } from '../../../shared/models/cud-response';

@Injectable({
  providedIn: 'root'
})

export class EmployeeApi {

  
  private url: string = "http://localhost:9091/api";
  private _httpClient = inject(HttpClient);

  public getEmployees(): Observable<Employee[]> {
    return this._httpClient.get<Employee[]>(`${this.url}/employees`);
  }

  public getEmpDetail(id:number): Observable<Employee> {
      return this._httpClient.get<Employee>(`${this.url}/employees/${id}`);
  }

   public registerEmp(employee:Employee):Observable<CudResponse>{
      return this._httpClient.post<CudResponse>(`${this.url}/employees`,employee)
    }
  
}

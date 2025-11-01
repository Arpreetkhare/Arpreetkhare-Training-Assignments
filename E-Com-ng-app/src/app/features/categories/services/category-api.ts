import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category';
import { CategoryResponse } from '../models/category-response';
import { ProductListResponse } from '../../products/models/product-list-response';

@Injectable({
  providedIn: 'root'
})
export class CategoryApi {
  
  private _httpclient = inject(HttpClient)
  private baseUrl:string = "http://localhost:9090/api";


  private _getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  public getAllCategories():Observable<CategoryResponse>{
    return this._httpclient.get<CategoryResponse>(`${this.baseUrl}/categories` , {
      headers:this._getHeaders(),
    }
      
    );
  }
  public getProductBYcategory(cat: string): Observable<ProductListResponse> {
    return this._httpclient.get<ProductListResponse>(
      `${this.baseUrl}/products?category=${cat}` , {
      headers:this._getHeaders(),

      }
    );
}

}

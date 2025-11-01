import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

import { ProductListResponse } from '../models/product-list-response';
import { ProductDetailsResponse } from '../models/product-details-response';

@Injectable({
  providedIn: 'root'
})
export class ProductsApi {
  private _baseUrl: string = "http://localhost:9090/api";
  private _httpClient = inject(HttpClient);


  private _getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  getproducts(): Observable<ProductListResponse> {
    return this._httpClient.get<ProductListResponse>(`${this._baseUrl}/products` ,{
      headers: this._getHeaders(),
    });
  }
  getProductDetails(id: string): Observable<ProductDetailsResponse> {
    return this._httpClient.get<ProductDetailsResponse>(`${this._baseUrl}/products/${id}` , {
      headers: this._getHeaders(),
    });
  }
}

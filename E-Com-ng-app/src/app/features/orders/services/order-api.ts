import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderListResponse } from '../models/order-list-response';

@Injectable({
  providedIn: 'root'
})
export class OrderApi {

  private baseUrl = 'http://localhost:9090/api/orders'; // backend URL

  private http = inject(HttpClient);

  private _getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  // ✅ Get all orders for logged-in user
  getUserOrders(): Observable<{ orders: OrderListResponse[] }> {
    return this.http.get<{ orders: OrderListResponse[] }>(`${this.baseUrl}` ,{
      headers:this._getHeaders()
    });
  }

  // ✅ Create a new order
  createOrder(orderData: OrderListResponse): Observable<{ order: OrderListResponse }> {
    return this.http.post<{ order: OrderListResponse }>(`${this.baseUrl}`, orderData , {
      headers:this._getHeaders()
    });
  }

  // ✅ Get order by ID
  getOrderById(id: string): Observable<OrderListResponse> {
    return this.http.get<OrderListResponse>(`${this.baseUrl}/${id}` , {
      headers:this._getHeaders()
    });
  }

  // ✅ Update order status (optional, for admin)
  updateOrderStatus(id: string, status: string): Observable<OrderListResponse> {
    return this.http.put<OrderListResponse>(
      `${this.baseUrl}/${id}/status`,
      { status }, 
      { headers: this._getHeaders() }
    );
  }


  // ✅ Get all orders for logged-in user
  getAllOrders(): Observable<{ orders: OrderListResponse[] }> {
    return this.http.get<{ orders: OrderListResponse[] }>(`${this.baseUrl}/all` ,{
      headers:this._getHeaders()
    });
  }
}

// import { Injectable, inject } from '@angular/core';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Cart } from '../models/cart';
// import { CartItem } from '../models/cart';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartApi {
//   private _http = inject(HttpClient);
//   private baseUrl = 'http://localhost:9090/api/carts';

//   private _getHeaders(): HttpHeaders {
//     const token = localStorage.getItem('token');
//     return new HttpHeaders({
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${token}`,
//     });
//   }


//   /** 🛒 Get current user cart (GET /api/cart) */
//   getUserCart(): Observable<{ cart: Cart }> {
//     return this._http.get<{ cart: Cart }>(`${this.baseUrl}` ,
//       {
//         headers:this._getHeaders(),
//       }
//     );
//   }

//   /** ➕ Add or update a cart item (POST /api/cart/items) */
//   addOrUpdateItem(item: { productId: string; quantity: number; price: number }): Observable<{ cart: Cart }> {
//     return this._http.post<{ cart: Cart }>(`${this.baseUrl}/items`, item , 
//      {
//       headers:this._getHeaders(),
//     });
//   }

//   /** ❌ Remove a cart item (DELETE /api/cart/items/:productId) */
//   removeItem(productId: string): Observable<{ cart: Cart }> {
//     return this._http.delete<{ cart: Cart }>(`${this.baseUrl}/items/${productId}`, {
//       headers:this._getHeaders(),
//     });
//   }
// }


import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { Cart } from '../models/cart';

@Injectable({ providedIn: 'root' })
export class CartApi {
  private _http = inject(HttpClient);
  private baseUrl = 'http://localhost:9090/api/carts';

  // full cart stream
  private cartSource = new BehaviorSubject<Cart | null>(null);
  cart$ = this.cartSource.asObservable();

  // derived count stream
  private cartCountSource = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSource.asObservable();

  private _getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  // helper to push cart into both sources
  private pushCart(cart: Cart | null) {
    this.cartSource.next(cart);
    const count = cart?.items?.length || 0;
    this.cartCountSource.next(count);
  }

  // GET current cart (will also update streams)
  getUserCart(): Observable<{ cart: Cart }> {
    return this._http.get<{ cart: Cart }>(`${this.baseUrl}`, {
      headers: this._getHeaders(),
    }).pipe(
      tap(res => this.pushCart(res?.cart || null))
    );
  }

  // add or update item (backend returns updated cart)
  addOrUpdateItem(item: { productId: string; quantity: number; price: number }): Observable<{ cart: Cart }> {
    return this._http.post<{ cart: Cart }>(`${this.baseUrl}/items`, item, {
      headers: this._getHeaders(),
    }).pipe(
      tap(res => this.pushCart(res?.cart || null))
    );
  }

  // remove item
  removeItem(productId: string): Observable<{ cart: Cart }> {
    return this._http.delete<{ cart: Cart }>(`${this.baseUrl}/items/${productId}`, {
      headers: this._getHeaders(),
    }).pipe(
      tap(res => this.pushCart(res?.cart || null))
    );
  }

  // optional: force-set cart (useful after login)
  setCart(cart: Cart | null) {
    this.pushCart(cart);
  }
}


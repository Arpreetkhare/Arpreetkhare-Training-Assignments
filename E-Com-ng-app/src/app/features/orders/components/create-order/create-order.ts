import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { OrderApi } from '../../services/order-api';
import { OrderListResponse } from '../../models/order-list-response';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'bajaj-create-order',
  imports: [CommonModule , FormsModule],
  templateUrl: './create-order.html',
  styleUrl: './create-order.css',
})
export class CreateOrder {

  private _router = inject(Router);
  private _orderApi = inject(OrderApi);
  private _sub:Subscription|undefined;

  protected orderRes:OrderListResponse = new OrderListResponse();


  onCreateOrder():void{
    this.calculateTotal();
    this._sub = this._orderApi.createOrder(this.orderRes).subscribe({
      next: (res) => {
        
        console.log('✅ Order created successfully:', res);
        alert('Order created successfully!');
        this._router.navigate(['orders']);
      },
      error: (err) => {
        console.error('❌ Error:', err);
        alert('Failed to create order.');
      }
    });
  }

  calculateTotal(): void {
    this.orderRes.totalAmount = this.orderRes.items.reduce(
      (sum, item) => sum + (item.quantity * item.price),
      0
    );
  }

   removeItem(i: number): void {
    this.orderRes.items.splice(i, 1);
    this.calculateTotal();
  }

  ngOnDestroy():void{
    this._sub?.unsubscribe;
  }
}

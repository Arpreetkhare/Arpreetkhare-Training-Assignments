import { Component, OnInit, inject } from '@angular/core';
import { OrderApi } from '../../services/order-api';
import { OrderListResponse } from '../../models/order-list-response';
import { SecurityApi } from '../../../security/service/security-api';

@Component({
  selector: 'bajaj-order-list',
  imports: [],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderList implements OnInit {

  private orderApi = inject(OrderApi);
  private authService = inject(SecurityApi); // 🔒 get user info
  orders: OrderListResponse[] = [];
  loading = true;
  errorMessage = '';
  protected currentRoleForStatus = this.authService.getRole(); 

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    const currentUser = this.authService.getRole(); 
    const user = this.authService.getToken();

    console.log('role kya hai :', currentUser);
    console.log('token kya hai :', user);


    if (currentUser === 'admin') {
      // 👑 Admin sees all orders
      this.fetchAllOrders();
    } else {
      // 👤 Normal user sees their own
      this.fetchUserOrders();
    }
  }

  private fetchUserOrders(): void {
    this.loading = true;
    this.orderApi.getUserOrders().subscribe({
      next: (res) => {
        this.orders = res.orders;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load user orders.';
        this.loading = false;
      },
    });
  }

  private fetchAllOrders(): void {
    this.loading = true;
    this.orderApi.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res.orders;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load all orders.';
        this.loading = false;
      },
    });
  }

  changeStatus(orderId: string, newStatus: string) {
    this.orderApi.updateOrderStatus(orderId, newStatus).subscribe({
      next: (updatedOrder) => {
        console.log('✅ Order updated:', updatedOrder);
        this.fetchOrders(); // refresh UI
      },
      error: (err) => console.error('❌ Update failed:', err)
    });
  }
}

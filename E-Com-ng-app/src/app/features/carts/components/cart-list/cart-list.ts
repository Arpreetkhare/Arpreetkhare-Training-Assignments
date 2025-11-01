import { Component, inject, OnInit } from '@angular/core';
import { CartApi } from '../../services/cart-api';
import { Cart } from '../../models/cart';
import { CartItem } from '../../models/cart';
import { ProductData } from '../../../products/models/product-data';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'bajaj-cart',
  imports:[RouterLink],
  
  templateUrl: './cart-list.html',
  
})
export class CartList implements OnInit {
  
  private cartApi = inject(CartApi);
  private _router = inject(Router);
  cart?: Cart;

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartApi.getUserCart().subscribe({
      next: (res) => { 
        console.log('🧾 Cart Response:', res.cart);
        this.cart = res.cart;
        this.cartApi.setCart(res.cart);
      },
      error: (err) => console.error('Failed to load cart:', err)
    });
  }

  increaseQuantity(item: CartItem) {
  
    
    item.quantity++,
    item.price = item.quantity*item.price,    
    this.syncItemWithBackend(item);

  }  
  

  


  decreaseQuantity(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
      item.price= item.quantity * item.price;
      this.syncItemWithBackend(item);
    }

  }    
private syncItemWithBackend(item: CartItem) {
    const req = {
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.price,
    };

    this.cartApi.addOrUpdateItem(req).subscribe({
      next: (res) => {
        console.log('Synced:', res.cart);
        this.cartApi.setCart(res.cart); // update global store silently
      },
      error: (err) => {
        console.error('Sync failed:', err);
        alert('Something went wrong while updating item.');
      },
    });
  }


  getCartTotal(): number {
    if (!this.cart || !this.cart.items) return 0;
    return this.cart.items.reduce(
      (sum, item) => sum + (item.productId.price * item.quantity),
      0
    );
  }

  removeItem(item: CartItem) {
    if (!this.cart) return;
    this.cart.items = this.cart.items.filter((i) => i.productId._id !== item.productId._id);
    this.cartApi.removeItem(item.productId._id).subscribe({
      next: (res) => this.cartApi.setCart(res.cart),
      error: (err) => console.error('Remove failed:', err),
    });
  }

  onProceedToCheckout(): void {
  if (!this.cart || this.cart.items.length === 0) {
    alert('🛒 Your cart is empty! Add some products first.');
    return;
  }

    this._router.navigate(['/create-order']);
  }

  trackByProductId(index: number, item: CartItem): string {
    return item.productId._id;
  }

}

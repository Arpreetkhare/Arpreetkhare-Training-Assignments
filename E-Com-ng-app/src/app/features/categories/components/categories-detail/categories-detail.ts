
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryApi } from '../../services/category-api';
import { ProductListResponse } from '../../../products/models/product-list-response';
import { ProductData } from '../../../products/models/product-data';
import { CartApi } from '../../../carts/services/cart-api';

@Component({
  selector: 'bajaj-product-by-category',
  templateUrl: './categories-detail.html',
  styleUrl: './categories-detail.css',
})
export class CategoriesDetail implements OnInit {
  private _productService = inject(CategoryApi);
  private _route = inject(ActivatedRoute);

  products: ProductData[] = [];
  categoryId: string = '';
  isLoading: boolean = true;
  errorMsg: string = '';

  ngOnInit(): void {
    this.categoryId = this._route.snapshot.paramMap.get('id') ?? '';
    this.loadProducts();
  }

  private loadProducts(): void {
    this._productService.getProductBYcategory(this.categoryId).subscribe({
      next: (res: ProductListResponse) => {
        this.products = res.data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMsg = 'Failed to load products.';
        this.isLoading = false;
      }
    });
  }

  private cartApi = inject(CartApi);
  
  addToCart(product: ProductData) {
      // const reqObj = new CartItem();
      // reqObj.price = product.price;
      // reqObj.productId = product;
      // reqObj.quantity = 1;
  
      this.cartApi.addOrUpdateItem({productId: product._id, quantity: 1, price: product.price}).subscribe({
        next: (res) => {
          console.log('✅ Added to Cart:', res.cart);
          alert(`${product.name} added to cart successfully`);
        },
        error: (err) => {
          console.error('❌ Failed to add to cart', err);
        }
      });
    }
  
}


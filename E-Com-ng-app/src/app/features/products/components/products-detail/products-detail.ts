import { Component, OnInit , inject , OnDestroy} from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';



import { ProductsApi } from '../../services/products-api';

import { ProductDetailsResponse } from '../../models/product-details-response';
import { CartApi } from '../../../carts/services/cart-api';
import { ProductData } from '../../models/product-data';
import { ProductListResponse } from '../../models/product-list-response';



@Component({
  selector: 'bajaj-products-detail',
  imports: [CommonModule ,NgbCarouselModule],
  templateUrl: './products-detail.html',
  styleUrl: './products-detail.css',
})
export class ProductsDetail implements OnInit , OnDestroy{
  private _productService = inject(ProductsApi);
  private _activatedRoute = inject(ActivatedRoute);
  protected products: ProductListResponse;
  

  private _productDetailSubcription:Subscription;

  protected product:ProductDetailsResponse = new ProductDetailsResponse();
  


  ngOnInit(): void {
    let productId = this._activatedRoute.snapshot.params['id'];
     this._productService.getProductDetails(productId).subscribe({
        next: data =>{
          this.product = data;
        },
        error : err=>{
        console.log(err);
      }
      })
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
  
  


  

  ngOnDestroy(): void {
      
  }

}

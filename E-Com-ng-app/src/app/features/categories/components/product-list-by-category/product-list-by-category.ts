import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsApi } from '../../../products/services/products-api';
import { ProductListResponse } from '../../../products/models/product-list-response';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CategoryApi } from '../../services/category-api';

@Component({
  selector: 'bajaj-product-list-by-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list-by-category.html',
  styleUrl: './product-list-by-category.css',
})
export class ProductListByCategory {
  private _route = inject(ActivatedRoute);
  private _catService = inject(CategoryApi);
  protected productRes: ProductListResponse = new ProductListResponse();
  private _sub: Subscription;

  protected categoryId: string = '';

  ngOnInit() {
    this.categoryId = this._route.snapshot.paramMap.get('categoryId') ?? '';
    if (this.categoryId) {
      this._sub = this._catService.getProductBYcategory(this.categoryId).subscribe({
        next: (res) => (this.productRes = res),
        error: (err) => console.error('Error loading products', err),
      });
    }
  }

  ngOnDestroy() {
    this._sub?.unsubscribe();
  }
}



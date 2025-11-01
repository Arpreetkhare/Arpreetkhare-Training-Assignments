import { Component , inject} from '@angular/core';
import { ProductsApi } from '../../services/products-api';
import { ProductData } from '../../models/product-data';
import { ProductListResponse } from '../../models/product-list-response';
import { NgxPaginationModule } from 'ngx-pagination';
import { DateGlobalizationPipe } from '../../../../shared/pipes/date-globalization-pipe';
import { LowerCaseTrunkPipe } from '../../../../shared/pipes/lower-case-trunk-pipe';
import { ProductsDetail } from '../products-detail/products-detail';
import { Subscription, UnsubscriptionError } from 'rxjs';
import { RouterLink } from '@angular/router';
import { CartApi } from '../../../carts/services/cart-api';
import { CartItem } from '../../../carts/models/cart';

@Component({
  selector: 'bajaj-products-list',
  imports: [NgxPaginationModule , DateGlobalizationPipe , RouterLink],
  templateUrl: './products-list.html',
  standalone: true,
  // template: `<h1> hello ji </h1>`,
  styleUrl: './products-list.css',
})
export class ProductsList {

  private productService = inject(ProductsApi)

  _productService:Subscription;

  protected products: ProductListResponse;
  protected searchChars:string = "";
  protected filteredProduct:ProductData[];
  protected pageNumber:number= 1;
  protected pageSize:number = 6;
  protected previousPage: number = 1;
  protected selectedID:string;
  

  ngOnInit():void{
    this._productService = this.productService.getproducts().subscribe({
      next:Data =>{
        
        this.products = Data;
        this.filteredProduct = [...Data.data];
        
      },
        error: err =>{
          this.products.success=false;
          this.products.data = [];
          this.filteredProduct = [];
        console.log(err);
      }


    })
  }

  protected OnProductSelection(id:string){
    this.selectedID = id;
  }

  protected childMessage:string;

  protected handleChildMsg(str : string):void{
    this.childMessage = str;
  }

  protected clms: string[] = [
  "Name",
  "SKU",
  "Description",
  "Price",
  "Discount",
  "Category",
  "Brand",
  "Stock",
  "Rating",
  "Number of Reviews",
  "Color",
  "Material",
  "Warranty",
  "Featured",
  "Created At",
  "Updated At"
];

protected onSearchProduct():void{
  this.pageNumber = 1;

  const query = this.searchChars.toLowerCase();

  if(!query || query ==''){
    this.filteredProduct = [...this.products.data];
    this.pageNumber = this.previousPage;

  }

  else{
    this.filteredProduct = this.products.data.filter(product => product.name.toLowerCase().includes(query));
    this.pageNumber = 1;
  }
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



  ngOnDestroy(): void{
    this._productService.unsubscribe;
  }


}


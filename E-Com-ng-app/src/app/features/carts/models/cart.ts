import { ProductData } from "../../products/models/product-data";

export class CartItem {
  _id?: string;
  productId: ProductData;
  quantity: number;
  price: number;

  
}

export class Cart {
  _id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;

  constructor() {
    this._id = '';
    this.userId = '';
    this.items = [];
    this.totalAmount = 0;
  }
}

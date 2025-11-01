import { OrderItem } from "./order-item";
import { Payment } from "./payment";
import { ShippingAddress } from "./shipping-address";

export class OrderListResponse {
  _id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  payment: Payment;
  orderStatus: string;
  totalAmount: number;
  createdAt?: string;
  updatedAt?: string;
  img?:[];

  constructor() {
    this._id = '';
    this.userId = '';
    this.items = [];
    this.shippingAddress = new ShippingAddress();
    this.payment = new Payment();
    this.orderStatus = '';
    this.totalAmount = 0;
    this.createdAt = '';
    this.updatedAt = '';
    this.img = [];
  }
}

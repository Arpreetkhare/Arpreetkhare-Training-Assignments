import { ProductData } from "./product-data";

export class ProductListResponse {
    success: boolean;
    total: number;
    page: number;
    pages: number;
    count: number;
    data: ProductData[];


    constructor() {
    this.success = false;
    this.total = 0;
    this.page = 1;
    this.pages = 0;
    this.count = 0;
    this.data = [];
  }
}

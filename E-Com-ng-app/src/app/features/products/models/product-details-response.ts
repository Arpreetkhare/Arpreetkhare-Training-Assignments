import { ProductData } from "./product-data";

export class ProductDetailsResponse {
    success: boolean;
    data: ProductData;

    constructor(){
        this.success = false;
        this.data = new ProductData();
    }
}

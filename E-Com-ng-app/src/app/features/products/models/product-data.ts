export class ProductData {
    _id: string;
    name: string;
    sku: string;
    description: string;
    price: number;
    discount: number;
    categoryId: ProductCategory;
    brand: string;
    images: string[];
    stock: number;
    rating: number;
    numReviews: number;
    attributes: Attribute;
    isFeatured: boolean;
    createdAt: Date;
    updatedAt: Date;

    constructor() {
        this._id = '';
        this.name = '';
        this.sku = '';
        this.description = '';
        this.price = 0;
        this.discount = 0;
        this.categoryId = new ProductCategory();
        this.brand = '';
        this.images = [];
        this.stock = 0;
        this.rating = 0;
        this.numReviews = 0;
        this.attributes = new Attribute();
        this.isFeatured = false;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}

export class ProductCategory {
    _id: string;
    name: string;

    constructor() {
        this._id = '';
        this.name = '';
    }
}

export class Attribute {
    color: string;
    material: string;
    warranty: string;

    constructor() {
        this.color = '';
        this.material = '';
        this.warranty = '';
    }
}

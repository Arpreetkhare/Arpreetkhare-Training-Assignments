import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductListByCategory } from './product-list-by-category';

describe('ProductListByCategory', () => {
  let component: ProductListByCategory;
  let fixture: ComponentFixture<ProductListByCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListByCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductListByCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

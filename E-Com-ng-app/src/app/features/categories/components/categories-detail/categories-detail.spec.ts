import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriesDetail } from './categories-detail';

describe('CategoriesDetail', () => {
  let component: CategoriesDetail;
  let fixture: ComponentFixture<CategoriesDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriesDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriesDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

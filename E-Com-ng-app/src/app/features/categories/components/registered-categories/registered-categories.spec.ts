import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisteredCategories } from './registered-categories';

describe('RegisteredCategories', () => {
  let component: RegisteredCategories;
  let fixture: ComponentFixture<RegisteredCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisteredCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisteredCategories);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

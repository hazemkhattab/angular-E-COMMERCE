import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductdDetails } from './productd-details';

describe('ProductdDetails', () => {
  let component: ProductdDetails;
  let fixture: ComponentFixture<ProductdDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductdDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductdDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

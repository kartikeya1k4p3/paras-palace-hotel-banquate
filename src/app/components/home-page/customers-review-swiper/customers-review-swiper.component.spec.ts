import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomersReviewSwiperComponent } from './customers-review-swiper.component';

describe('CustomersReviewSwiperComponent', () => {
  let component: CustomersReviewSwiperComponent;
  let fixture: ComponentFixture<CustomersReviewSwiperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomersReviewSwiperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomersReviewSwiperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

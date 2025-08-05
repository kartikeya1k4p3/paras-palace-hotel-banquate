import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelBookingFormComponent } from './hotel-booking-form.component';

describe('HotelBookingFormComponent', () => {
  let component: HotelBookingFormComponent;
  let fixture: ComponentFixture<HotelBookingFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotelBookingFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HotelBookingFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

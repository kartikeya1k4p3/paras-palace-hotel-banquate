import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomAvailabilityDetailsComponent } from './room-availability-details.component';

describe('RoomAvailabilityDetailsComponent', () => {
  let component: RoomAvailabilityDetailsComponent;
  let fixture: ComponentFixture<RoomAvailabilityDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomAvailabilityDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomAvailabilityDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

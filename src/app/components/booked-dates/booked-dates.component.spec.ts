import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookedDatesComponent } from './booked-dates.component';

describe('BookedDatesComponent', () => {
  let component: BookedDatesComponent;
  let fixture: ComponentFixture<BookedDatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookedDatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookedDatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

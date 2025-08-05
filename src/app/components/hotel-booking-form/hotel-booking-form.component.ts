import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-hotel-booking-form',
  imports: [ReactiveFormsModule],
  templateUrl: './hotel-booking-form.component.html',
  styleUrl: './hotel-booking-form.component.scss'
})
export class HotelBookingFormComponent {
 bookingForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      roomType: ['', Validators.required],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      guests: [1, [Validators.required, Validators.min(1)]],
      specialRequest: ['']
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      console.log('Booking Data:', this.bookingForm.value);
    } else {
      this.bookingForm.markAllAsTouched();
    }
  }

  onIdUpload(event: any) {
  const file = event.target.files[0];
  if (file) {
    console.log('ID Proof Uploaded:', file);
    // store it or upload to server
  }
}

}

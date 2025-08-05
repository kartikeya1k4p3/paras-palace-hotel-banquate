import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-book-now',
  standalone: true,
  imports: [ReactiveFormsModule,NgIf],
  templateUrl: './book-now.component.html',
  styleUrls: ['./book-now.component.scss']
})
export class BookNowComponent implements OnInit {
  bookForm!: FormGroup;
  submitted = false;
  step = 1;
  qrCodeUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PAYMENT-LINK-123';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.bookForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      idProof: [null, Validators.required],
      eventDate: ['', [Validators.required, this.dateValidator]],
      termsAccepted: [false, Validators.requiredTrue]
    });
  }

  dateValidator(control: any) {
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate > today ? null : { invalidDate: true };
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    this.bookForm.patchValue({ idProof: file });
  }

  nextStep() {
    this.submitted = true;
    if (this.bookForm.valid) {
      this.step = 2;
    }
  }

  goBack() {
    this.step = 1;
  }

  submitBooking() {
    console.log('Booking Details:', this.bookForm.value);
    alert('Booking Successful!');
  }
}

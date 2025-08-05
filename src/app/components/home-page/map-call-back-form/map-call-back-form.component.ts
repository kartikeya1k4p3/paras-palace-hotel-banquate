import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-map-call-back-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgIf],
  templateUrl: './map-call-back-form.component.html',
  styleUrls: ['./map-call-back-form.component.scss'],
})
export class MapCallBackFormComponent {
  
  callBackForm: FormGroup;
  minEventDate: string;

  constructor(private fb: FormBuilder) {
    const today = new Date();
    const tomorrow = new Date(today.setDate(today.getDate() + 1));
    this.minEventDate = tomorrow.toISOString().split('T')[0];

    this.callBackForm = this.fb.group({
      name: ['', Validators.required],
      contactNo: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      eventDate: ['', [Validators.required, this.futureDateValidator]],
      address: ['', Validators.required],
    });
  }

  futureDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // ignore time

    return selectedDate > today ? null : { notFutureDate: true };
  }

  onSubmit() {
    if (this.callBackForm.valid) {
      alert('Form submitted successfully!');
      console.log(this.callBackForm.value);
      this.callBackForm.reset();
    } else {
      this.callBackForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
    }
  }
}

import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { EventService } from '../../shared/services/event';
import { Event } from '../../shared/models/event.model';


//  Custom validator to prevent selecting past dates

function futureDateValidator(control: any) {
  if (!control.value) return null; // required validator will handle empty

  const selectedDate = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // ignore time

  return selectedDate < today ? { pastDate: true } : null;
}

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    FormsModule
  ],
  templateUrl: './event-form.html',
})
export class EventFormComponent {
  eventForm!: FormGroup;
  minDate: Date = new Date(); // today, prevents selecting past dates

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private router: Router,
  ) {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      date: ['', [Validators.required, futureDateValidator]],
      location: ['', Validators.required],
      totalSeats: [1, [Validators.required, Validators.min(1)]],
    });
  }

  submitEvent() {
    if (this.eventForm.invalid) return;

    const formValue = this.eventForm.value;

    const newEvent: Event = {
      id: crypto.randomUUID(),
      name: formValue.name,
      date: formValue.date,
      location: formValue.location,
      totalSeats: formValue.totalSeats,
      reservedSeats: [],
    };

    this.eventService.addEvent(newEvent);
    this.eventForm.reset();
    this.router.navigate(['/events']);
  }
}

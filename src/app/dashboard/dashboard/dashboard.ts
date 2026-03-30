import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { EventService } from '../../shared/services/event';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  totalEvents = 0;
  totalSeats = 0;
  reservedSeats = 0;
  availableSeats = 0;
  fullyBookedEvents = 0;

  constructor(private eventService: EventService) {}

  // after load the component ... these stats automatically displayed
  ngOnInit() {
    this.eventService.events$.subscribe((events) => {
      this.totalEvents = events.length;
      this.totalSeats = events.reduce((sum, e) => sum + e.totalSeats, 0);
      this.reservedSeats = events.reduce((sum, e) => sum + e.reservedSeats.length, 0);
      this.availableSeats = this.totalSeats - this.reservedSeats;
      this.fullyBookedEvents = events.filter((e) => e.totalSeats === e.reservedSeats.length).length;
    });
  }
}

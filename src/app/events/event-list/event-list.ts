import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { EventService } from '../../shared/services/event';
import { Event } from '../../shared/models/event.model';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { DatePipe } from '@angular/common';
import { SearchByNamePipe } from '../../shared/pipes/search-by-name-pipe';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterLink,
    MatInput,
    MatLabel,
    MatFormField,
    DatePipe,
    SearchByNamePipe,
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventsListComponent {
  events: Event[] = [];
  searchText = ''; // assign empty character to search text initially

  constructor(
    private eventService: EventService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.eventService.events$.subscribe((data) => {
      this.events = data;
    });
  }

  deleteEvent(eventId: string) {
    this.eventService.deleteEvent(eventId);
  }

  openEvent(eventId: string) {
    this.router.navigate(['/events', eventId]);
  }
}

import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../../shared/services/event';
import { Event } from '../../shared/models/event.model';
import { HoverEffectDirective } from '../../shared/directives/hover-effect';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [HoverEffectDirective],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css',
})
export class EventDetailComponent {
  event?: Event;
  seats: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
  ) {}

  ngOnInit() {
    const eventId = this.route.snapshot.paramMap.get('id');

    if (!eventId) return; // if id dont exist the further execution will stop

    this.eventService.events$.subscribe((events) => {
      const foundEvent = events.find((e) => e.id === eventId);

      if (foundEvent) {
        this.event = foundEvent;

        this.generateSeats(foundEvent.totalSeats);
      }
    });
  }

  // generating the seats on the seat grid
  generateSeats(totalSeats: number) {
    this.seats = Array.from({ length: totalSeats }, (_, i) => i + 1);
  }

  toggleSeat(seat: number) {
    if (!this.event) return;
    this.eventService.toggleSeat(this.event.id, seat);
  }
}

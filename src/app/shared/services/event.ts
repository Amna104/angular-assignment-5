import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private storageKey = 'events_data';

  private eventsSubject = new BehaviorSubject<Event[]>([]);

  events$ = this.eventsSubject.asObservable();

  constructor() {
    this.loadEventsFromStorage();
  }

  private loadEventsFromStorage(): void {
    const storedEvents = localStorage.getItem(this.storageKey);

    if (storedEvents) {
      const parsedEvents: Event[] = JSON.parse(storedEvents);
      this.eventsSubject.next(parsedEvents);
    }
  }

  private saveEventsToStorage(events: Event[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(events));
  }

  addEvent(newEvent: Event): void {
    const currentEvents = this.eventsSubject.getValue();

    const updatedEvents = [...currentEvents, newEvent];

    this.eventsSubject.next(updatedEvents);
    this.saveEventsToStorage(updatedEvents);
  }

  // delete events functionality
  deleteEvent(eventId: string): void {
    const currentEvents = this.eventsSubject.getValue();

    const updatedEvents = currentEvents.filter((event) => event.id !== eventId);

    this.eventsSubject.next(updatedEvents);
    this.saveEventsToStorage(updatedEvents);
  }

  getEventById(eventId: string): Event | undefined {
    const events = this.eventsSubject.getValue();
    return events.find((event) => event.id === eventId);
  }

  // to update the reserved state list
  toggleSeat(eventId: string, seatNumber: number) {
    const events = this.eventsSubject.getValue();

    const updatedEvents = events.map((event) => {
      if (event.id !== eventId) return event;

      const alreadyReserved = event.reservedSeats.includes(seatNumber);

      let updatedSeats: number[];

      if (alreadyReserved) {
        updatedSeats = event.reservedSeats.filter((s) => s !== seatNumber);
      } else {
        updatedSeats = [...event.reservedSeats, seatNumber];
      }

      // return the copy of the array after changing
      return {
        ...event,
        reservedSeats: updatedSeats,
      };
    });

    this.eventsSubject.next(updatedEvents);

    // localStorage.setItem('events', JSON.stringify(updatedEvents));
  }
}

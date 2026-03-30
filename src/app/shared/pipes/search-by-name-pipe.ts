import { Pipe, PipeTransform } from '@angular/core';
import { Event } from '../models/event.model';

@Pipe({
  name: 'searchByName',
  standalone: true,
})
export class SearchByNamePipe implements PipeTransform {
  transform(events: Event[], searchText: string): Event[] {
    if (!events || !searchText) return events;

    const lowerSearch = searchText.toLowerCase();

    return events.filter((event) => event.name.toLowerCase().includes(lowerSearch));
  }
}

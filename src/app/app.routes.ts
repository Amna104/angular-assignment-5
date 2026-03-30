import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard/dashboard';
import { EventsListComponent } from './events/event-list/event-list';
import { EventFormComponent } from './events/event-form/event-form';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'events',
    component: EventsListComponent,
  },
  {
    path: 'events/create',
    component: EventFormComponent,
  },
  {
    path: 'events/:id', // dynamic route based on id
    loadComponent: () =>
      import('./events/event-detail/event-detail').then((m) => m.EventDetailComponent),
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },

  {
    path: '**', // wildcard route
    redirectTo: 'dashboard',
  },
];

import { Routes } from '@angular/router';
import { ContactPageComponent } from './pages/contact/contact.component';
import { EventDetailPageComponent } from './pages/event-detail/event-detail.component';
import { EventsPageComponent } from './pages/events/events.component';
import { GalleryPageComponent } from './pages/gallery/gallery.component';
import { HomePageComponent } from './pages/home/home.component';
import { ServicesPageComponent } from './pages/services/services.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Kaanuka — Marriage Events & Bespoke Wedding Celebrations',
  },
  {
    path: 'services',
    component: ServicesPageComponent,
    title: 'What We Do | Kaanuka Marriage Events',
  },
  {
    path: 'events',
    component: EventsPageComponent,
    title: 'Already Done Events | Kaanuka Marriage Events',
  },
  {
    path: 'events/:slug',
    component: EventDetailPageComponent,
    title: 'Event Story & Photos | Kaanuka Marriage Events',
  },
  {
    path: 'gallery',
    component: GalleryPageComponent,
    title: 'Stored Event Photos | Kaanuka Marriage Events',
  },
  {
    path: 'contact',
    component: ContactPageComponent,
    title: 'Contact Details & Bookings | Kaanuka Marriage Events',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

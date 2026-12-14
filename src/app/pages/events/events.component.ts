import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AddEventModalComponent } from '../../components/add-event-modal/add-event-modal.component';
import { EventCategory } from '../../models/kaanuka.models';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [RouterLink, FormsModule, AddEventModalComponent],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss',
})
export class EventsPageComponent {
  readonly portfolio = inject(KaanukaPortfolioService);

  readonly categories: EventCategory[] = [
    'All',
    'Muhurtham & Mandap',
    'Haldi & Mehendi',
    'Sangeet Night',
    'Reception Gala',
    'Engagement',
  ];

  readonly selectedCategory = signal<EventCategory>('All');
  readonly searchQuery = signal<string>('');
  readonly showAddModal = signal(false);

  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return this.portfolio.completedEvents().filter((evt) => {
      const matchesCat = category === 'All' || evt.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.city.toLowerCase().includes(q) ||
        evt.decorTheme.toLowerCase().includes(q)
      );
    });
  });

  removeCustom(id: string, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.portfolio.removeCustomEvent(id);
  }
}


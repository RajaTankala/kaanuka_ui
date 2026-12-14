import { Component, computed, inject, signal } from '@angular/core';
import { AddEventModalComponent } from '../../components/add-event-modal/add-event-modal.component';
import { PhotoLightboxComponent } from '../../components/photo-lightbox/photo-lightbox.component';
import { EventCategory } from '../../models/kaanuka.models';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [PhotoLightboxComponent, AddEventModalComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryPageComponent {
  readonly portfolio = inject(KaanukaPortfolioService);

  readonly categories: EventCategory[] = [
    'All',
    'Muhurtham & Mandap',
    'Haldi & Mehendi',
    'Sangeet Night',
    'Reception Gala',
    'Engagement',
    'Hospitality & Feast',
  ];

  readonly selectedCategory = signal<EventCategory>('All');
  readonly lightboxIndex = signal<number | null>(null);
  readonly showAddModal = signal(false);

  readonly filteredPhotos = computed(() => {
    const cat = this.selectedCategory();
    const photos = this.portfolio.allPhotos();
    if (cat === 'All') return photos;
    return photos.filter((p) => p.ceremony === cat);
  });

  openPhoto(idx: number): void {
    this.lightboxIndex.set(idx);
  }
}


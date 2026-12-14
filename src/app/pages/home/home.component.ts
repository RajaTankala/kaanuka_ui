import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AddEventModalComponent } from '../../components/add-event-modal/add-event-modal.component';
import { PhotoLightboxComponent } from '../../components/photo-lightbox/photo-lightbox.component';
import { GalleryPhoto } from '../../models/kaanuka.models';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, PhotoLightboxComponent, AddEventModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomePageComponent {
  readonly portfolio = inject(KaanukaPortfolioService);

  readonly featuredEvents = computed(() => this.portfolio.completedEvents().slice(0, 6));
  readonly featuredPhotos = computed(() => this.portfolio.allPhotos().slice(0, 6));

  readonly lightboxIndex = signal<number | null>(null);
  readonly showAddEventModal = signal(false);

  openPhoto(index: number): void {
    this.lightboxIndex.set(index);
  }

  closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  onPhotoClicked(photo: GalleryPhoto): void {
    const idx = this.featuredPhotos().findIndex((p) => p.id === photo.id);
    this.openPhoto(idx >= 0 ? idx : 0);
  }
}


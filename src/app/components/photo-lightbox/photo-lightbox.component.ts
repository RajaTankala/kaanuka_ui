import { Component, HostListener, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryPhoto } from '../../models/kaanuka.models';

@Component({
  selector: 'app-photo-lightbox',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './photo-lightbox.component.html',
  styleUrl: './photo-lightbox.component.scss',
})
export class PhotoLightboxComponent {
  readonly photos = input.required<GalleryPhoto[]>();
  readonly currentIndex = input.required<number>();
  readonly closed = output<void>();
  readonly indexChanged = output<number>();

  get currentPhoto(): GalleryPhoto | undefined {
    const list = this.photos();
    const idx = this.currentIndex();
    return list[idx];
  }

  prev(): void {
    const total = this.photos().length;
    if (total <= 1) return;
    const nextIdx = (this.currentIndex() - 1 + total) % total;
    this.indexChanged.emit(nextIdx);
  }

  next(): void {
    const total = this.photos().length;
    if (total <= 1) return;
    const nextIdx = (this.currentIndex() + 1) % total;
    this.indexChanged.emit(nextIdx);
  }

  close(): void {
    this.closed.emit();
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowLeft') {
      this.prev();
    } else if (event.key === 'ArrowRight') {
      this.next();
    }
  }
}


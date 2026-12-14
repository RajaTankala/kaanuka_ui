import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PhotoLightboxComponent } from '../../components/photo-lightbox/photo-lightbox.component';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-event-detail-page',
  standalone: true,
  imports: [RouterLink, PhotoLightboxComponent],
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
})
export class EventDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly portfolio = inject(KaanukaPortfolioService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly event = computed(() => this.portfolio.getEventBySlug(this.slug()));
  readonly lightboxIndex = signal<number | null>(null);
}


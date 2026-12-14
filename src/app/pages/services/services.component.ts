import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesPageComponent {
  readonly portfolio = inject(KaanukaPortfolioService);
  readonly openFaqIndex = signal<number | null>(0);

  readonly ceremonyMatrix = [
    {
      ceremony: 'Pelli Choopulu & Engagement',
      focus: 'Pastel floral backdrops, ring-exchange plinth, Lagna Patrika tray styling & family high tea.',
    },
    {
      ceremony: 'Haldi & Mangala Snanam',
      focus: 'Marigold curtains, brass urlis, organic turmeric bowls, folk dhol & sunlit cane seating.',
    },
    {
      ceremony: 'Mehendi Carnival',
      focus: 'Senior henna artists, bangle bars, fresh mogra hair jewelry & vibrant canopy lounges.',
    },
    {
      ceremony: 'Sangeet & Cocktail Gala',
      focus: 'Mirror-gold stage, line-array sound, lighting cues, rehearsal scheduling & dance floor.',
    },
    {
      ceremony: 'Baraat & Grand Entry',
      focus: 'Vintage car/ghodi coordination, floral Phoolon Ki Chadar, dhol troupe & cold-spark cues.',
    },
    {
      ceremony: 'Muhurtham & Mandapam',
      focus: 'Custom carved mandap, priest samagri kit, nadaswaram cues & on-time auspicious timing.',
    },
    {
      ceremony: 'Traditional Wedding Feast',
      focus: 'Banana-leaf & silver-plate pankti service, chef coordination & piping-hot batch dining.',
    },
    {
      ceremony: 'Evening Reception & Farewell',
      focus: 'Ballroom ceiling drapes, VIP stage flow, return thamboolam gifts & guest airport drops.',
    },
  ];

  toggleFaq(idx: number): void {
    this.openFaqIndex.update((current) => (current === idx ? null : idx));
  }
}


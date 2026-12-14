import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EventCategory } from '../../models/kaanuka.models';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-add-event-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-event-modal.component.html',
  styleUrl: './add-event-modal.component.scss',
})
export class AddEventModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly portfolio = inject(KaanukaPortfolioService);

  readonly closed = output<void>();
  readonly eventAdded = output<void>();

  readonly categories: Exclude<EventCategory, 'All'>[] = [
    'Muhurtham & Mandap',
    'Haldi & Mehendi',
    'Sangeet Night',
    'Reception Gala',
    'Engagement',
    'Hospitality & Feast',
  ];

  readonly samplePresets = [
    { label: 'Twilight Mandap', url: 'images/mandap-hero.jpg' },
    { label: 'Haldi Courtyard', url: 'images/haldi-mehendi.jpg' },
    { label: 'Sangeet Stage', url: 'images/sangeet-night.jpg' },
    { label: 'Reception Banquet', url: 'images/reception-gala.jpg' },
    { label: 'Bridal Walkway', url: 'images/bridal-walkway.jpg' },
    { label: 'Wedding Feast', url: 'images/wedding-feast.jpg' },
  ];

  readonly uploadedPreview = signal<string>('images/mandap-hero.jpg');
  readonly uploadError = signal<string>('');

  readonly form = this.fb.nonNullable.group({
    coupleNames: ['', [Validators.required, Validators.minLength(3)]],
    title: ['', [Validators.required, Validators.minLength(5)]],
    category: ['Muhurtham & Mandap' as Exclude<EventCategory, 'All'>, Validators.required],
    celebrationSpan: ['2-Day Wedding Celebration', Validators.required],
    dateLabel: ['December 2026', Validators.required],
    venue: ['', Validators.required],
    city: ['Hyderabad', Validators.required],
    guestCount: [350, [Validators.required, Validators.min(20)]],
    decorTheme: ['Fresh Jasmine, Brass & Royal Drapes', Validators.required],
    servicesText: [
      'Mandap & Floral Styling, Guest Hospitality, Traditional Feast Coordination',
      Validators.required,
    ],
    photoCaption: ['Signature Ceremony Setup'],
    summary: ['', [Validators.required, Validators.minLength(15)]],
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.uploadError.set('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      this.uploadError.set('Please choose an image under 3 MB for local browser storage.');
      return;
    }

    this.uploadError.set('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.uploadedPreview.set(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  selectPreset(url: string): void {
    this.uploadError.set('');
    this.uploadedPreview.set(url);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const val = this.form.getRawValue();
    const servicesDelivered = val.servicesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    this.portfolio.addCustomEvent({
      title: val.title,
      coupleNames: val.coupleNames,
      category: val.category,
      celebrationSpan: val.celebrationSpan,
      dateLabel: val.dateLabel,
      venue: val.venue,
      city: val.city,
      guestCount: Number(val.guestCount),
      decorTheme: val.decorTheme,
      summary: val.summary,
      photoDataUrl: this.uploadedPreview(),
      photoCaption: val.photoCaption,
      servicesDelivered,
    });

    this.eventAdded.emit();
    this.closed.emit();
  }
}


import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { KaanukaPortfolioService } from '../../services/kaanuka-portfolio.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactPageComponent {
  private readonly fb = inject(FormBuilder);
  readonly portfolio = inject(KaanukaPortfolioService);

  readonly copiedNotice = signal<string>('');
  readonly submittedConfirmation = signal<string>('');

  readonly scopeOptions = [
    'Complete 2–3 Day Marriage Planning & Decor',
    'Mandapam & Muhurtham Decor Only',
    'Haldi, Mehendi & Sangeet Production',
    'Reception Gala Styling & Catering Coordination',
    'Engagement / Pelli Choopulu Celebration',
    'Destination Wedding Orchestration',
  ];

  readonly inquiryForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    email: ['', [Validators.required, Validators.email]],
    eventDate: ['', Validators.required],
    cityVenue: ['', Validators.required],
    eventScope: [this.scopeOptions[0], Validators.required],
    estimatedGuests: ['300–500 Guests', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  copyDetail(label: string, value: string): void {
    navigator.clipboard?.writeText(value).then(() => {
      this.copiedNotice.set(`${label} copied: ${value}`);
      setTimeout(() => this.copiedNotice.set(''), 2600);
    });
  }

  submitInquiry(): void {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    const val = this.inquiryForm.getRawValue();
    this.portfolio.submitInquiry(val);
    this.submittedConfirmation.set(
      `Thank you, ${val.fullName}! Your marriage event inquiry for ${val.eventDate} has been recorded. Our Kaanuka planning director will reach out at ${val.phone} within 24 hours.`
    );
    this.inquiryForm.reset({
      fullName: '',
      phone: '',
      email: '',
      eventDate: '',
      cityVenue: '',
      eventScope: this.scopeOptions[0],
      estimatedGuests: '300–500 Guests',
      message: '',
    });
  }
}


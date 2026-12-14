import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KAANUKA_CONTACT } from '../../data/kaanuka.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly contact = KAANUKA_CONTACT;
  readonly currentYear = new Date().getFullYear();
}


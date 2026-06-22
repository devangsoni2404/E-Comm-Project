import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FormsModule,CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  year = new Date().getFullYear();
  email = '';
  subscribeMessage = '';

  subscribe(): void {
    const trimmed = this.email.trim();
    if (!trimmed) {
      this.subscribeMessage = 'Enter your email to subscribe.';
      return;
    }

    this.subscribeMessage = 'Thanks! You are subscribed.';
    this.email = '';
  }
}

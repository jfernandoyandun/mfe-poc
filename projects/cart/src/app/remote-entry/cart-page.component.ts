import { Component, inject, NgZone, OnDestroy } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnDestroy {
  private zone = inject(NgZone);

  items: any[] = [];
  private boundHandler = (e: Event) => {
    const detail = (e as CustomEvent).detail;
    this.zone.run(() => {
      this.items = [...this.items, detail];
      localStorage.setItem('cart.items', JSON.stringify(this.items));
      console.log('[cart] received cart:add', detail, 'current items:', this.items);
    });
  };

  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart.items') ?? '[]');
    window.addEventListener('cart:add', this.boundHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener('cart:add', this.boundHandler);
  }
}

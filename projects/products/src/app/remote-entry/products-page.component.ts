import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [NgFor],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss'
})
export class ProductsPageComponent {
  products = [
    { id: 1, name: 'Router AX', price: 120 },
    { id: 2, name: 'ONT XGS-PON', price: 200 }
  ];

  add(p: any) {
    window.dispatchEvent(new CustomEvent('cart:add', { detail: p }));
    console.log('[products] dispatched cart:add', p);

    const saved = JSON.parse(localStorage.getItem('cart.items') ?? '[]');
    localStorage.setItem('cart.items', JSON.stringify([...saved, p]));
  }
}

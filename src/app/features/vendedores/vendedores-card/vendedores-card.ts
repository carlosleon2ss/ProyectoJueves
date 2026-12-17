import { Component, input } from '@angular/core';
import { Vendedor } from '../model/vendedores-model';

@Component({
  imports: [],
  selector: 'app-vendedores-card',
  styleUrl: './vendedores-card.css',
  templateUrl: './vendedores-card.html',
})
export class VendedoresCard {
  vendedor = input.required<Vendedor>();

  get iniciales(): string {
    return this.vendedor()
      .name.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('');
  }
}

import { Component, Input } from '@angular/core';

import { Producto } from '../model/model';
import { CurrencyPipe, NgIf } from '@angular/common';


@Component({
  imports: [CurrencyPipe, NgIf],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

    @Input({ required: true }) producto!: Producto;
  
}

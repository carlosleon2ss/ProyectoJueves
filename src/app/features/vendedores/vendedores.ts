import { Component, inject } from '@angular/core';
import { VendedoresService } from './vendedores-service/vendedores-service';
import { Vendedor } from './model/vendedores-model';
import { VendedoresCard } from './vendedores-card/vendedores-card';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe, VendedoresCard],
  selector: 'app-vendedores',
  styleUrl: './vendedores.css',
  templateUrl: './vendedores.html',
})
export class Vendedores {
  private vendedoresService = inject(VendedoresService);

  vendedores$ = this.vendedoresService.listarVendedores();

  terminoBusqueda = '';

  actualizarBusqueda(event: Event): void {
    this.terminoBusqueda = (event.target as HTMLInputElement).value;
  }

  filtrar(vendedores: Vendedor[]): Vendedor[] {
    const termino = this.terminoBusqueda.trim().toLowerCase();
    if (!termino) return vendedores;

    return vendedores.filter(
      (v) =>
        v.name.toLowerCase().includes(termino) ||
        v.email.toLowerCase().includes(termino) ||
        v.phone.toLowerCase().includes(termino)
    );
  }
}

import { Component, inject } from '@angular/core';
import { ClienteService } from './cliente-service/cliente.service';
import { AsyncPipe } from '@angular/common';
import { Cliente } from './model/model-cliente';

@Component({
  imports: [AsyncPipe],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes {
  private clientesService = inject(ClienteService);

  clientes$ = this.clientesService.listarClientes();

  actualizarBusqueda(event: Event): void {
    this.terminoBusqueda = (event.target as HTMLInputElement).value;
  }

  terminoBusqueda: string = '';

  filtrar(clientes: Cliente[]): Cliente[] {
    const termino = this.terminoBusqueda.trim().toLowerCase();
    if (!termino) return clientes;

    return clientes.filter((c) =>
      c.name.toLowerCase().includes(termino) ||
      c.email.toLowerCase().includes(termino) ||
      c.phone.includes(termino)
    );
  }

  contarActivos(clientes: Cliente[]): number {
    return clientes.filter((c) => c.active).length;
  }

  contarInactivos(clientes: Cliente[]): number {
    return clientes.filter((c) => !c.active).length;
  }
}

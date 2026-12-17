
import { Component, inject} from '@angular/core';
import { ProductosService } from './producto-service/producto.service';
import { ProductCard } from './product-card/product-card';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe, ProductCard],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos {
   private productosService = inject(ProductosService);

  productos$ = this.productosService.listarProductos();
  
  
  terminoBusqueda = '';

  actualizarBusqueda(event: Event): void {
    this.terminoBusqueda = (event.target as HTMLInputElement).value;
  }

  
  filtrar(productos: any[]) { 
    const termino = this.terminoBusqueda.trim().toLowerCase();
    if (!termino) return productos;

    return productos.filter((p) =>
      p.name.toLowerCase().includes(termino)
    );
  }
}

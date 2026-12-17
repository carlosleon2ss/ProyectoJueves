import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  readonly secciones = [
    {
      titulo: 'Modulos del sistema',
      items: [{ nombre: 'Productos', ruta: '/productos', icono: 'building' }],
    },
    {
      items: [{ nombre: 'Clientes', ruta: '/clientes', icono: 'users' }],
    },
    {
      items: [{ nombre: 'Vendedores', ruta: '/vendedores', icono: 'briefcase' }],
    },
    {
      items: [{ nombre: 'Configuracion', ruta: '/configuracion', icono: 'settings' }],
    },
  ];
}

import { Routes } from '@angular/router';
import { MainLayout } from './core/components/main-layout/main-layout';
import { Productos } from './features/productos/productos';
import { Clientes } from './features/clientes/clientes';
import { Vendedores } from './features/vendedores/vendedores';
import { Configuracion } from './features/configuracion/configuracion';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'productos' },
      { path: 'productos', component: Productos },
      { path: 'clientes', component: Clientes},
      { path: 'vendedores', component: Vendedores },
      { path: 'configuracion', component: Configuracion }
    ],
  },
  { path: '**', redirectTo: 'productos' },
];

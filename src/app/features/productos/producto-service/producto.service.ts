// productos.service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { enviroment } from '../../../enviroments';
import { Producto } from '../model/model';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  http = inject(HttpClient);
  url = new enviroment().url;

  listarProductos(){
    return this.http.get<Producto[]>(this.url + 'exam_products?select=*&order=id.asc');
  }

}
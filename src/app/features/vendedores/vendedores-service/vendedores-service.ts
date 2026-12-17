import { HttpClient } from '@angular/common/http';
import { Component, inject, Injectable } from '@angular/core';
import { enviroment } from '../../../enviroments';
import { Vendedor } from '../model/vendedores-model';


@Injectable({ providedIn: 'root' })

export class VendedoresService {
    http = inject(HttpClient);
    url = new enviroment().url;

  listarVendedores(){
    return this.http.get<Vendedor[]>(this.url + 'exam_sellers?select=*&order=id.asc');
  }

}

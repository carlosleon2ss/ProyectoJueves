import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { enviroment } from '../../../enviroments';
import { Cliente } from '../model/model-cliente';


@Injectable({ providedIn: 'root' })
export class ClienteService {
  http = inject(HttpClient);
  url = new enviroment().url;

    listarClientes(){
    return this.http.get<Cliente[]>(this.url + 'exam_customers?select=*&order=id.asc');
  }

}
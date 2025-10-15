import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ProductM } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductS {
  
  private http = inject(HttpClient)

  constructor(){}

  getProducts(){
    // Que formato se espera para los datos y a que URL o endpoint va la conexión 
    return this.http.get<ProductM[]>('https://api.escuelajs.co/api/v1/products');
  }
}
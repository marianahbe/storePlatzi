import { Component, signal, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './domains/shared/components/header/header';
import { ProductM } from './domains/shared/models/product';

import { CartService } from './domains/shared/services/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('store');

  products = signal<ProductM[]>([]);

  private cartService = inject(CartService)

  addToCart(product: ProductM){
    this.cartService.addToCart(product);  
  };
  onActivate(componentRef: any) {
    // Verifica si el componente cargado tiene el método 'addToCart'
    // que esperamos sea un EventEmitter (el @Output)
    if (componentRef.addToCart && componentRef.addToCart.subscribe) {
      // Suscribe la función addToCart de 'App' al evento 'addToCart' del componente hijo
      componentRef.addToCart.subscribe((product: ProductM) => {
        this.addToCart(product);
      });
    }
  }
}

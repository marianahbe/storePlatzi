import { Component, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductM } from '../../models/product';

@Component({
  selector: 'app-header',
  imports: [ CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  hideSideMenu = signal(true);
  public cartItems: ProductM[] = [];

  @Input() totalItems: number = 0;

  @Input() cartTotal: number = 0;

  @Input({ required: true })
  set cart(value: ProductM[]) {
    this.cartItems = value; 
    // El console.log (ahora debe aparecer si app.ts envía nueva referencia)
    console.log('HEADER DEBUG: Carrito actualizado. Total de ítems:', value.length);
  }

  toogleSideMenu(){
    this.hideSideMenu.update(prevState => !prevState)
  }
}

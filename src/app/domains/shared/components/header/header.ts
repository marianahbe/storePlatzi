import { Component, signal, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductM } from '../../models/product';
import { CartService } from '../../services/cart';
import { RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [ CommonModule, RouterLinkWithHref],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  hideSideMenu = signal(true);

  private cartService = inject(CartService)

  // 1. Array de productos únicos (para el @for en el sidebar)
  public cartItems = this.cartService.cartItems; 
  
  // 2. Total de unidades (para el badge)
  public totalItems = this.cartService.totalItems;

  // 3. Total monetario (para el resumen)
  public cartTotal = this.cartService.cartTotal;

  toogleSideMenu(){
    this.hideSideMenu.update(prevState => !prevState)
  }
}

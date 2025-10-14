import { Component, EventEmitter, Input, Output } from '@angular/core';

import { ProductM } from '../../../shared/models/product';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product {
  @Input({required: true}) product!: ProductM;

  @Output() addToCart = new EventEmitter();

  addToCartHandler(){
    this.addToCart.emit(this.product);
  }
}


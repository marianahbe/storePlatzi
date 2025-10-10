import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product {
  @Input({required: true}) img: string= '';
  @Input({required: true}) price: number= 0;
  @Input({required: true}) title: string= '';

  @Output() addToCart = new EventEmitter();

  addToCartHandler(){
    console.log('click from child');
    this.addToCart.emit('message from child ' + this.title);
  }
}


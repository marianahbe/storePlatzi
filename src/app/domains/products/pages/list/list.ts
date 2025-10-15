import { Component, signal, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductC } from '@products/components/product/product';
import { ProductM } from '@shared/models/product';
import { CartService } from '../../../shared/services/cart';
import { ProductS } from '../../../shared/services/product';
@Component({
  selector: 'app-list',
  imports: [CommonModule, ProductC],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {

  products = signal<ProductM[]>([]);

  private cartService = inject(CartService);
  private productService = inject(ProductS);

  @Output() addToCart = new EventEmitter<ProductM>();

  ngOnInit(){
    this.productService.getProducts()
    .subscribe({
      next: (products) => {
        this.products.set(products)
      }, 
      error: () => {

      }
    })
  }

  onaddToCart(product: ProductM) {
    this.addToCart.emit(product); // Emite el producto al componente padre (App a través del router-outlet)
  }
}

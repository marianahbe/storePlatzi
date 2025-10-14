import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './domains/shared/components/header/header';
import { ProductM } from './domains/shared/models/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('store');

  cart = signal<ProductM[]>([]);

  totalItems = computed(() => {
    // Usamos reduce para iterar sobre el array y sumar el campo 'quantity'
    // El '|| 0' es una precaución por si 'quantity' fuera undefined en algún momento.
    return this.cart().reduce((acc, product) => acc + (product.quantity || 0), 0);
  });

  cartTotal = computed(() => {
    // Usamos reduce para sumar el (precio * cantidad) de cada producto.
    const total = this.cart().reduce((acc, product) => {
      // Precio total del item = precio unitario * cantidad
      const itemTotal = product.price * (product.quantity || 0); 
      return acc + itemTotal;
    }, 0);
    
    // Opcional: Redondear a dos decimales, útil para monedas
    return Math.round(total * 100) / 100;
  });

  addToCart(product: ProductM){
    // **NUEVA LÓGICA:**
    this.cart.update(prevState => {
      // 1. Buscar si el producto ya existe en el carrito por su ID
      const productIndex = prevState.findIndex(item => item.id === product.id);

      if (productIndex !== -1) {
        // 2. Si el producto ya existe (productIndex !== -1): SUMAR CANTIDAD
        const newCart = [...prevState];
        
        // Clonar el ítem específico para asegurar la inmutabilidad
        const existingItem = newCart[productIndex];
        
        newCart[productIndex] = {
          ...existingItem,
          // Aumentar la cantidad, o inicializarla si es la primera vez que se maneja
          quantity: (existingItem.quantity || 1) + 1 
        };
        
        return newCart; // Devuelve el nuevo arreglo con el producto actualizado
        
      } else {
        // 3. Si el producto es nuevo: AÑADIR CON CANTIDAD 1
        return [
          ...prevState, 
          {
            ...product, 
            quantity: 1 // Inicializar la cantidad en 1
          }
        ];
      }
    })
  }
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

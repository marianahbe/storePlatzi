import { Injectable, signal, computed } from '@angular/core'
import { ProductM } from './../models/product'

@Injectable({
  providedIn: 'root'
})

// Maneja el estado del carrito de compras

export class CartService {
  cartItems = signal<ProductM[]>([]);

  // Usamos reduce para iterar sobre el array y sumar el campo 'quantity'
  // El '|| 0' es una precaución por si 'quantity' fuera undefined en algún momento.

  totalItems = computed(() => {
    const cart = this.cartItems();
    return cart.reduce((acc, product) => acc + (product.quantity || 0), 0);
  })

  constructor() {}

  cartTotal = computed(() => {
    // Usamos reduce para sumar el (precio * cantidad) de cada producto.
    const total = this.cartItems().reduce((acc, product) => {
      // Precio total del item = precio unitario * cantidad
      const itemTotal = product.price * (product.quantity || 0); 
      return acc + itemTotal;
    }, 0);
    
    // Opcional: Redondear a dos decimales, útil para monedas
    return Math.round(total * 100);
  });

  addToCart(product: ProductM){
    // **NUEVA LÓGICA:**
    this.cartItems.update(prevState => {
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
          quantity: (existingItem.quantity || 0) + 1 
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
}

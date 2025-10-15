import { Component, signal, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductC } from './../../components/product/product';

import { ProductM } from './../../../shared/models/product'

@Component({
  selector: 'app-list',
  imports: [CommonModule, ProductC],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {

  products = signal<ProductM[]>([]);

  @Output() addToCart = new EventEmitter<ProductM>();

  constructor(){
    const initProducts: ProductM[] = [
      {
        id: 1,
        title: 'Velvet mustard three seater sofa',
        price: 3500,
        image: "https://imgs.search.brave.com/uts1VHvvS398bHl18uVVM-gLAycm1NZjeqKyn_J2UV8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMCx0/cmltPTA7MDsxOzAv/aW1hZ2VzL29yaWdp/bmFsLzI1NTM5NC03/ODEwNjc1My1ob3Zl/cmpwZy5qcGc"
      },
      {
        id: 2,
        title: 'Chocolate three seater sofa golden accents',
        price: 4000,
        image: "https://imgs.search.brave.com/ZbARs4OaRrd3SIak1vyCjYDtQZK5O7XuzFJeErIg9So/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMCx0/cmltPTA7MDsxOzAv/aW1hZ2VzL29yaWdp/bmFsLzI3MTc1OC03/ODE1MzU0Mi1ob3Zl/cmpwZy5qcGc"
      },
      {
        id: 3,
        title: 'L shape green sofa',
        price: 6000,
        image: "https://imgs.search.brave.com/9PD6jpPaxrUxhZRm88pZUuMKDMrIgGaoT3ufUFReGwg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMCx0/cmltPTA7MDsxOzAv/aW1hZ2VzL29yaWdp/bmFsLzI3MTY0My03/ODE1MzIzOC1ob3Zl/cmpwZy5qcGc"
      },
      {
        id: 4,
        title: 'L shape antique rose sofa',
        price: 6000,
        image: "https://imgs.search.brave.com/KkckDFGnUqGkaZ_QWRrh4uiJmo1KK7t0Sah-wBLCOM8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMC9p/bWFnZXMvb3JpZ2lu/YWwvMjcxNzA0LTc4/MTUzNDM2LWhvdmVy/anBnLmpwZw"
      },
      {
        id: 5,
        title: 'Linen bisque four seater sofa',
        price: 4100,
        image: "https://imgs.search.brave.com/-IoHyeB9hxY0gawWenj0ntPg4hsKiGiK_cBRkvVjJZk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMC9p/bWFnZXMvb3JpZ2lu/YWwvMjM5MTczLTcw/Mjc1MzEzOC1ob3Zl/cmpwZy5qcGc"
      },
      {
        id: 6,
        title: 'Leather chestnut three seater sofa',
        price: 5000,
        image: "https://imgs.search.brave.com/x9X7vH-bXi52i-3LBLseG_98O1tRdDhCDGkE9K6ajvI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc29ob2hvbWUu/Y29tL2Nkbi1jZ2kv/aW1hZ2UvZml0PWNy/b3AsZm9ybWF0PWF1/dG8scXVhbGl0eT03/NSx3aWR0aD0zMDAs/aGVpZ2h0PTQwMCx0/cmltPTA7MDsxOzAv/aW1hZ2VzL29yaWdp/bmFsLzIzNzYyMS03/ODEwNzA0MC1ob3Zl/cmpwZy5qcGc"
      }
    ];
    this.products.set(initProducts);
  }
  onaddToCart(product: ProductM) {
    this.addToCart.emit(product); // Emite el producto al componente padre (App a través del router-outlet)
  }
}

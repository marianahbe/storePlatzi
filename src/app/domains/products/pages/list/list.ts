import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './../../components/product/product';

@Component({
  selector: 'app-list',
  imports: [CommonModule, Product],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {
  fromChild(event: string){
    console.log('Father');
    console.log(event);
  }
}

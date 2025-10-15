import { Component, signal } from '@angular/core';

import { Counter } from './../../../shared/components/counter/counter'
import { Highlight } from '@shared/directives/highlight';

@Component({
  selector: 'app-about',
  imports: [Counter, Highlight],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  duration = signal(1000);
  message = signal('Hola');

  changeDuration(event: Event){
    const input = event.target as HTMLInputElement;
    this.duration.set(input.valueAsNumber);
  }
  changeMessage(event: Event){
    const input = event.target as HTMLInputElement;
    this.message.set(input.value);
  }
}

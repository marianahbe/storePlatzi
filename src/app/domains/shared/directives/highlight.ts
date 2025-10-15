import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[Highlight]'
})
export class Highlight {

  element = inject(ElementRef);

  constructor() { }

  ngOnInit(){
    this.element.nativeElement.style.backgroundColor = "pink";
  }
}

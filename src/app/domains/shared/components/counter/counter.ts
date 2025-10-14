import { Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss'
})
export class Counter {
  @Input({required: true}) duration: number = 0;
  @Input({required: true}) message: string = '';

  constructor(){
    // NO ASYNC
    // before render
    console.log('constructor');
    console.log('-'.repeat(10));
  }

  ngOnChanges(changes: SimpleChanges){
    // before and during render
    console.log('ngOnChanges');
    console.log('-'.repeat(10));
    console.log(changes);
    const duration = changes['duration'];
    if(duration && duration.currentValue === duration.previousValue){
      this.doSomething();
    };
  }

  ngOnInit(){
    // after render, very used
    // only runs once
    // async, then, subs 
    console.log('ngOnInit');
    console.log('-'.repeat(10));
    console.log('duration =>', this.duration);
    console.log('message =>', this.message);
  }

  ngAfterViewInit(){
    // after ngOnInit
    // after render
    // cuando los hijos del componente ya fueron renderizados 
    console.log('ngAfterViewInit');
    console.log('-'.repeat(10));
  }

  ngOnDestroy(){
    // after destruction of component    
    console.log('ngOnDestroy');
    console.log('-'.repeat(10));
  }

  doSomething(){
    console.log('change duration')
  }
}

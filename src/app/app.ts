import { Component, OnInit, signal } from '@angular/core';
import { TestComponentComponent } from "./components/test-component/test-component.component";
import { PrimeNG } from 'primeng/config';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] as any
})
export class App implements OnInit{
  protected readonly title = signal('prime-test');

  constructor(private primeng: PrimeNG) {}

  ngOnInit(): void {
    this.primeng.ripple.set(true);
    this.primeng.zIndex = {
      modal: 1100,
      overlay: 1000,
      menu: 1000,
      tooltip: 1100
    };

  }
}

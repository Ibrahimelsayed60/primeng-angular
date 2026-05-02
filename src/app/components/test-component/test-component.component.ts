import { Component } from '@angular/core';
import { ButtonModule, Button } from 'primeng/button';

@Component({
  selector: 'app-test-component',
  imports: [Button],
  templateUrl: './test-component.component.html',
  styleUrls: ['./test-component.component.css'] as any,
})
export class TestComponentComponent {}

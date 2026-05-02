import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { FluidModule } from 'primeng/fluid';

@Component({
  selector: 'app-input-number-test',
  imports: [InputNumberModule, FormsModule, FluidModule],
  templateUrl: './input-number-test.component.html',
  styleUrls: ['./input-number-test.component.css'] as any,
})
export class InputNumberTestComponent
{
  value1: number = 20;
  value2: number = 10.5;
  value3: number = 25;
}

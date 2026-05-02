import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-card-test',
  imports: [ButtonModule, CardModule],
  templateUrl: './card-test.component.html',
  styleUrls: ['./card-test.component.css'] as any,
})
export class CardTestComponent {}

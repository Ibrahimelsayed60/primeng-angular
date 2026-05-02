import { Component } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { OverlayBadgeModule } from 'primeng/overlaybadge';

@Component({
  selector: 'app-badge-test',
  imports: [BadgeModule, OverlayBadgeModule, ButtonModule],
  templateUrl: './badge-test.component.html',
  styleUrls: ['./badge-test.component.css'] as any,
})
export class BadgeTestComponent {}

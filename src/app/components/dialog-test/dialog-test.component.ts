import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-dialog-test',
  imports: [ButtonModule, DialogModule, InputTextModule, AvatarModule],
  templateUrl: './dialog-test.component.html',
  styleUrls: ['./dialog-test.component.css'] as any,
})
export class DialogTestComponent
{
  visible: boolean = false;

  showDialog() {
    this.visible = true;
  }
}

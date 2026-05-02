import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { ToastModule } from 'primeng/toast';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-autocomplete-form',
  imports: [ToastModule, AutoCompleteModule, ButtonModule, MessageModule,ReactiveFormsModule],
  templateUrl: './autocomplete-form.component.html',
  styleUrls: ['./autocomplete-form.component.css'] as any,
})
export class AutocompleteFormComponent
{
  messageService = inject(MessageService);
  items: any[] = [];
  exampleForm:FormGroup ;
  formSubmitted:boolean = false;

  constructor(private fb: FormBuilder) {
    this.exampleForm = this.fb.group({
      value:['', Validators.required]
    });
  }

  search(event: AutoCompleteCompleteEvent){
    this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
  }

  onSubmit(){
    this.formSubmitted = true;
    if(this.exampleForm?.valid){
      this.messageService.add({severity:'success', summary:'success', detail:'Form is submitted', life:3000});
      this.exampleForm.reset();
      this.formSubmitted = false;
    }
  }

  isInvalid(controlName: string){
    const control = this.exampleForm?.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }

}

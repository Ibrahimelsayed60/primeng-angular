import { Component, OnInit } from '@angular/core';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';


interface City{
  name: string;
  code: string;
}

@Component({
  selector: 'app-select-test',
  imports: [SelectModule, FormsModule],
  templateUrl: './select-test.component.html',
  styleUrls: ['./select-test.component.css'] as any,
})
export class SelectTestComponent implements OnInit
{
  cities!: City[] ;
  selectedCity: City|undefined;

  ngOnInit(): void {
    this.cities = [
      {name: 'New York', code: 'NY'},
      {name: 'Rome', code: 'RM'},
      {name: 'London', code: 'LDN'},
      {name: 'Istanbul', code: 'IST'},
      {name: 'Paris', code: 'PRS'},
      {name: 'New York', code: 'NY'},
      {name: 'Rome', code: 'RM'},
      {name: 'London', code: 'LDN'},
      {name: 'Istanbul', code: 'IST'},
      {name: 'Paris', code: 'PRS'}
    ];
  }

}

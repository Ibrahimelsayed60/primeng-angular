import { Component } from '@angular/core';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { FormsModule } from '@angular/forms';

interface AutoCompleteCompleteEvent{
  originalEvent: Event;
  query: string;
}


@Component({
  selector: 'app-autocomplete',
  imports: [
    AutoCompleteModule,
    FormsModule
  ],
  templateUrl: './autocomplete.component.html',
  styleUrls: ['./autocomplete.component.css'] as any,
})
export class AutocompleteComponent
{

  allItems = [
    {name:'Ahmed',role:'Doctor'},
    {name:'Sara',role:'Engineer'},
    {name:'John',role:'Teacher'},
    {name:'Emily',role:'Designer'},
    {name:'Michael',role:'Developer'},
    { name: 'Ali', role: 'Nurse' },
  { name: 'Mohamed', role: 'Admin' }
  ]

  items: any[] = [];
  value:any;

  search(event: AutoCompleteCompleteEvent) {

    const query = event.query.toLowerCase();
    this.items = this.allItems.filter(item =>
      item.name.toLowerCase().includes(query)
    );

    // this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
  }

}

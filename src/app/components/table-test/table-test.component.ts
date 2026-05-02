import { Component } from '@angular/core';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';

interface Product {
  code: string;
  name: string;
  category: string;
  quantity: number;
}

@Component({
  selector: 'app-table-test',
  imports: [TableModule],
  templateUrl: './table-test.component.html',
  styleUrls: ['./table-test.component.css'] as any,
})
export class TableTestComponent
{
  products: Product[] = [
    { code: 'P001', name: 'Laptop', category: 'Electronics', quantity: 15 },
    { code: 'P002', name: 'Mouse', category: 'Electronics', quantity: 50 },
    { code: 'P003', name: 'Keyboard', category: 'Electronics', quantity: 40 },
    { code: 'P004', name: 'Monitor', category: 'Electronics', quantity: 20 },
    { code: 'P005', name: 'Chair', category: 'Furniture', quantity: 25 },
    { code: 'P006', name: 'Desk', category: 'Furniture', quantity: 10 },
    { code: 'P007', name: 'Notebook', category: 'Stationery', quantity: 100 },
    { code: 'P008', name: 'Pen', category: 'Stationery', quantity: 200 },
    { code: 'P009', name: 'Printer', category: 'Electronics', quantity: 8 },
    { code: 'P010', name: 'Scanner', category: 'Electronics', quantity: 6 },
    { code: 'P011', name: 'Tablet', category: 'Electronics', quantity: 18 },
    { code: 'P012', name: 'Phone', category: 'Electronics', quantity: 30 },
    { code: 'P013', name: 'Headphones', category: 'Electronics', quantity: 45 },
    { code: 'P014', name: 'Speaker', category: 'Electronics', quantity: 22 },
    { code: 'P015', name: 'Backpack', category: 'Accessories', quantity: 35 },
    { code: 'P016', name: 'Lamp', category: 'Furniture', quantity: 12 },
    { code: 'P017', name: 'Whiteboard', category: 'Office', quantity: 7 },
    { code: 'P018', name: 'Marker', category: 'Stationery', quantity: 150 },
    { code: 'P019', name: 'Router', category: 'Electronics', quantity: 14 },
    { code: 'P020', name: 'USB Cable', category: 'Electronics', quantity: 60 }
  ];

  cols = [
        { field: 'code', header: 'Code' },
        { field: 'name', header: 'Name' },
        { field: 'category', header: 'Category' },
        { field: 'quantity', header: 'Quantity' }
    ];


}

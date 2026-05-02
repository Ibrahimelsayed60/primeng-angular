import { Component, OnInit, ViewChild } from '@angular/core';
import { TableModule, Table } from 'primeng/table';
import { SortEvent } from 'primeng/api';

interface Product {
  code: string;
  name: string;
  category: string;
  quantity: number;
}

@Component({
  selector: 'app-table-sort',
  imports: [TableModule],
  templateUrl: './table-sort.component.html',
  styleUrls: ['./table-sort.component.css'] as any,
})
export class TableSortComponent implements OnInit
{
  @ViewChild('dt') dt!: Table;
  products: Product[] = [];
  isSorted: boolean | null = null;
  initialValue: Product[] = [...this.products];
  ngOnInit(): void {
      this.products = [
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
      this.initialValue = [...this.products];
  }



  customSort(event: SortEvent) {
        if (this.isSorted == null || this.isSorted === undefined) {
            this.isSorted = true;
            this.sortTableData(event);
        } else if (this.isSorted == true) {
            this.isSorted = false;
            this.sortTableData(event);
        } else if (this.isSorted == false) {
            this.isSorted = null;
            this.products = [...this.initialValue];
            this.dt.reset();
        }
    }

    sortTableData(event: any) {
        event.data.sort((data1:any, data2:any) => {
            let value1 = data1[event.field];
            let value2 = data2[event.field];
            let result = null;
            if (value1 == null && value2 != null) result = -1;
            else if (value1 != null && value2 == null) result = 1;
            else if (value1 == null && value2 == null) result = 0;
            else if (typeof value1 === 'string' && typeof value2 === 'string') result = value1.localeCompare(value2);
            else result = value1 < value2 ? -1 : value1 > value2 ? 1 : 0;

            return event.order * result;
        });
    }

}

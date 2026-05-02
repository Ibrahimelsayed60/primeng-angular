import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablePaginationTestComponent } from './table-pagination-test.component';

describe('TablePaginationTestComponent', () => {
  let component: TablePaginationTestComponent;
  let fixture: ComponentFixture<TablePaginationTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablePaginationTestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TablePaginationTestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

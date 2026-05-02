import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputNumberTestComponent } from './input-number-test.component';

describe('InputNumberTestComponent', () => {
  let component: InputNumberTestComponent;
  let fixture: ComponentFixture<InputNumberTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputNumberTestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputNumberTestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

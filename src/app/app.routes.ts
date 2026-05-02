import { Routes } from '@angular/router';
import { TestComponentComponent } from './components/test-component/test-component.component';

export const routes: Routes = [
  {path: '', component: TestComponentComponent},
  {path: 'autocomplete', loadComponent: () => import('./components/autocomplete/autocomplete.component').then(m => m.AutocompleteComponent)},
  {path: 'form', loadComponent: () => import('./components/autocomplete-form/autocomplete-form.component').then(m => m.AutocompleteFormComponent)},
  {path:'select', loadComponent: () => import('./components/select-test/select-test.component').then(m => m.SelectTestComponent)},
  {path: 'input', loadComponent: () => import('./components/input-number-test/input-number-test.component').then(m => m.InputNumberTestComponent)},
  {path:'card', loadComponent: () => import('./components/card-test/card-test.component').then(m => m.CardTestComponent)},
  {path:'badge', loadComponent: () => import('./components/badge-test/badge-test.component').then(m => m.BadgeTestComponent)},
  {path: 'toast', loadComponent: () => import('./components/toast-test/toast-test.component').then(m => m.ToastTestComponent)},
  {path: 'dialog', loadComponent: () => import('./components/dialog-test/dialog-test.component').then(m => m.DialogTestComponent)},
  {path:'table', loadComponent: () => import('./components/table-test/table-test.component').then(m => m.TableTestComponent)},
  {path:'table-pagination', loadComponent: () => import('./components/table-pagination-test/table-pagination-test.component').then(m => m.TablePaginationTestComponent)},
  {path:'table-sort', loadComponent: () => import('./components/table-sort/table-sort.component').then(m => m.TableSortComponent)},
];

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovimientosListComponent } from './components/movimientos-list/movimientos-list.component';

const routes: Routes = [
  {
    path: '',
    component: MovimientosListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MovimientosRoutingModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MovimientosRoutingModule } from './movimientos-routing.module';
import { SharedModule } from '@shared/shared.module';
import { MovimientosListComponent } from './components/movimientos-list/movimientos-list.component';
import { MovimientoFormComponent } from './components/movimiento-form/movimiento-form.component';

@NgModule({
  declarations: [
    MovimientosListComponent,
    MovimientoFormComponent
  ],
  imports: [
    CommonModule,
    MovimientosRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class MovimientosModule { }

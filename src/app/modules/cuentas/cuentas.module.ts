import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { CuentasRoutingModule } from './cuentas-routing.module';
import { SharedModule } from '@shared/shared.module';
import { CuentasListComponent } from './components/cuentas-list/cuentas-list.component';
import { CuentaFormComponent } from './components/cuenta-form/cuenta-form.component';

@NgModule({
  declarations: [
    CuentasListComponent,
    CuentaFormComponent
  ],
  imports: [
    CommonModule,
    CuentasRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class CuentasModule { }

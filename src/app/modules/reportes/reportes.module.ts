import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { ReportesRoutingModule } from './reportes-routing.module';
import { SharedModule } from '@shared/shared.module';
import { ReportesComponent } from './components/reportes/reportes.component';

@NgModule({
  declarations: [
    ReportesComponent
  ],
  imports: [
    CommonModule,
    ReportesRoutingModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class ReportesModule { }

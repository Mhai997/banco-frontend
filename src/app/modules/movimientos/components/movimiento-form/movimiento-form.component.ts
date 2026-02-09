import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Movimiento, Cuenta } from '@core/models';
import { MovimientosService } from '../../services/movimientos.service';
import { CuentasService } from '../../../cuentas/services/cuentas.service';

@Component({
  selector: 'app-movimiento-form',
  templateUrl: './movimiento-form.component.html',
  styleUrls: ['./movimiento-form.component.css']
})
export class MovimientoFormComponent implements OnInit {
  @Input() movimiento: Movimiento | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  movimientoForm!: FormGroup;
  cuentas: Cuenta[] = [];
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private movimientosService: MovimientosService,
    private cuentasService: CuentasService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCuentas();
    
    if (this.movimiento) {
      this.movimientoForm.patchValue({
        ...this.movimiento,
        fecha: this.formatDateForInput(this.movimiento.fecha)
      });
    }
  }

  private initForm(): void {
    this.movimientoForm = this.fb.group({
      fecha: [this.formatDateForInput(new Date()), Validators.required],
      tipoMovimiento: ['', Validators.required],
      valor: [0, [Validators.required, Validators.pattern(/^-?\d+(\.\d{1,2})?$/)]],
      saldo: [0, [Validators.required, Validators.min(0)]],
      cuentaId: ['', Validators.required]
    });
  }

  private loadCuentas(): void {
    this.cuentasService.getAll().subscribe({
      next: (data: Cuenta[]) => {
        this.cuentas = data.filter(c => c.estado);
      },
      error: (error: Error) => {
        this.errorMessage = 'Error al cargar cuentas: ' + error.message;
      }
    });
  }

  onSubmit(): void {
    if (this.movimientoForm.invalid) {
      this.markFormGroupTouched(this.movimientoForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const movimientoData: Movimiento = this.movimientoForm.value;

    const request = this.movimiento && this.movimiento.id
      ? this.movimientosService.update(this.movimiento.id, movimientoData)
      : this.movimientosService.create(movimientoData);

    request.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.saved.emit();
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  getFieldError(fieldName: string): string {
    const field = this.movimientoForm.get(fieldName);
    
    if (!field || !field.touched || !field.errors) {
      return '';
    }

    if (field.errors['required']) {
      return 'Este campo es requerido';
    }
    if (field.errors['min']) {
      return `Valor mínimo ${field.errors['min'].min}`;
    }
    if (field.errors['pattern']) {
      return 'Formato inválido';
    }

    return '';
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  private formatDateForInput(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

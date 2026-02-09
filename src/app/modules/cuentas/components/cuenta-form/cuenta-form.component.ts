import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cuenta, Cliente } from '@core/models';
import { CuentasService } from '../../services/cuentas.service';
import { ClientesService } from '../../../clientes/services/clientes.service';

@Component({
  selector: 'app-cuenta-form',
  templateUrl: './cuenta-form.component.html',
  styleUrls: ['./cuenta-form.component.css']
})
export class CuentaFormComponent implements OnInit {
  @Input() cuenta: Cuenta | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  cuentaForm!: FormGroup;
  clientes: Cliente[] = [];
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private cuentasService: CuentasService,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadClientes();
    
    if (this.cuenta) {
      this.cuentaForm.patchValue(this.cuenta);
    }
  }

  private initForm(): void {
    this.cuentaForm = this.fb.group({
      numeroCuenta: ['', [Validators.required, Validators.minLength(5)]],
      tipoCuenta: ['', Validators.required],
      saldoInicial: [0, [Validators.required, Validators.min(0)]],
      clienteId: ['', Validators.required],
      estado: [true]
    });
  }

  private loadClientes(): void {
    this.clientesService.getAll().subscribe({
      next: (data: Cliente[]) => {
        this.clientes = data.filter(c => c.estado);
      },
      error: (error: Error) => {
        this.errorMessage = 'Error al cargar clientes: ' + error.message;
      }
    });
  }

  onSubmit(): void {
    if (this.cuentaForm.invalid) {
      this.markFormGroupTouched(this.cuentaForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const cuentaData: Cuenta = this.cuentaForm.value;

    const request = this.cuenta && this.cuenta.id
      ? this.cuentasService.update(this.cuenta.id, cuentaData)
      : this.cuentasService.create(cuentaData);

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
    const field = this.cuentaForm.get(fieldName);
    
    if (!field || !field.touched || !field.errors) {
      return '';
    }

    if (field.errors['required']) {
      return 'Este campo es requerido';
    }
    if (field.errors['minlength']) {
      return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
    }
    if (field.errors['min']) {
      return `Valor mínimo ${field.errors['min'].min}`;
    }

    return '';
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cliente } from '@core/models';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.css']
})
export class ClienteFormComponent implements OnInit {
  @Input() cliente: Cliente | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  clienteForm!: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.initForm();
    
    if (this.cliente) {
      this.clienteForm.patchValue(this.cliente);
    }
  }

  private initForm(): void {
    this.clienteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      genero: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(18), Validators.max(120)]],
      identificacion: ['', [Validators.required, Validators.minLength(5)]],
      direccion: ['', [Validators.required, Validators.minLength(5)]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      contrasena: ['', this.cliente ? [] : [Validators.required, Validators.minLength(6)]],
      estado: [true]
    });
  }

  onSubmit(): void {
    if (this.clienteForm.invalid) {
      this.markFormGroupTouched(this.clienteForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const clienteData: Cliente = this.clienteForm.value;

    const request = this.cliente && this.cliente.id
      ? this.clientesService.update(this.cliente.id, clienteData)
      : this.clientesService.create(clienteData);

    request.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.saved.emit();
      },
      error: (error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  getFieldError(fieldName: string): string {
    const field = this.clienteForm.get(fieldName);
    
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
    if (field.errors['max']) {
      return `Valor máximo ${field.errors['max'].max}`;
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
}

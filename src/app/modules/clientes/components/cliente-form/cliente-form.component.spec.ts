import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { ClienteFormComponent } from './cliente-form.component';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '@core/models';

describe('ClienteFormComponent', () => {
  let component: ClienteFormComponent;
  let fixture: ComponentFixture<ClienteFormComponent>;
  let mockClientesService: jest.Mocked<ClientesService>;

  const mockCliente: Cliente = {
    id: 1,
    nombre: 'Juan Pérez',
    genero: 'Masculino',
    edad: 30,
    identificacion: '1234567890',
    direccion: 'Calle 123',
    telefono: '0987654321',
    contrasena: 'password123',
    estado: true
  };

  beforeEach(async () => {
    mockClientesService = {
      create: jest.fn(),
      update: jest.fn(),
      getAll: jest.fn(),
      getById: jest.fn(),
      delete: jest.fn()
    } as any;

    await TestBed.configureTestingModule({
      declarations: [ClienteFormComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: ClientesService, useValue: mockClientesService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    component.ngOnInit();
    
    expect(component.clienteForm).toBeDefined();
    expect(component.clienteForm.get('nombre')?.value).toBe('');
    expect(component.clienteForm.get('estado')?.value).toBe(true);
  });

  it('should initialize form with cliente data when editing', () => {
    component.cliente = mockCliente;
    component.ngOnInit();
    
    expect(component.clienteForm.get('nombre')?.value).toBe(mockCliente.nombre);
    expect(component.clienteForm.get('edad')?.value).toBe(mockCliente.edad);
  });

  it('should validate required fields', () => {
    component.ngOnInit();
    
    const nombreControl = component.clienteForm.get('nombre');
    expect(nombreControl?.valid).toBeFalsy();
    
    nombreControl?.setValue('Test');
    expect(nombreControl?.valid).toBeTruthy();
  });

  it('should validate nombre minlength', () => {
    component.ngOnInit();
    
    const nombreControl = component.clienteForm.get('nombre');
    nombreControl?.setValue('ab');
    expect(nombreControl?.hasError('minlength')).toBeTruthy();
    
    nombreControl?.setValue('abc');
    expect(nombreControl?.hasError('minlength')).toBeFalsy();
  });

  it('should validate edad range', () => {
    component.ngOnInit();
    
    const edadControl = component.clienteForm.get('edad');
    edadControl?.setValue(17);
    expect(edadControl?.hasError('min')).toBeTruthy();
    
    edadControl?.setValue(121);
    expect(edadControl?.hasError('max')).toBeTruthy();
    
    edadControl?.setValue(25);
    expect(edadControl?.valid).toBeTruthy();
  });

  it('should validate telefono pattern', () => {
    component.ngOnInit();
    
    const telefonoControl = component.clienteForm.get('telefono');
    telefonoControl?.setValue('123');
    expect(telefonoControl?.hasError('pattern')).toBeTruthy();
    
    telefonoControl?.setValue('1234567890');
    expect(telefonoControl?.valid).toBeTruthy();
  });

  it('should create cliente when form is valid and no cliente exists', (done) => {
    component.ngOnInit();
    mockClientesService.create.mockReturnValue(of(mockCliente));
    
    component.clienteForm.patchValue({
      nombre: 'Test Cliente',
      genero: 'Masculino',
      edad: 30,
      identificacion: '1234567890',
      direccion: 'Test Address',
      telefono: '0987654321',
      contrasena: 'password123',
      estado: true
    });

    component.saved.subscribe(() => {
      expect(mockClientesService.create).toHaveBeenCalled();
      done();
    });

    component.onSubmit();
  });

  it('should update cliente when form is valid and cliente exists', (done) => {
    component.cliente = mockCliente;
    component.ngOnInit();
    mockClientesService.update.mockReturnValue(of(mockCliente));
    
    component.clienteForm.get('nombre')?.setValue('Updated Name');

    component.saved.subscribe(() => {
      expect(mockClientesService.update).toHaveBeenCalledWith(mockCliente.id, expect.any(Object));
      done();
    });

    component.onSubmit();
  });

  it('should not submit if form is invalid', () => {
    component.ngOnInit();
    
    component.onSubmit();
    
    expect(mockClientesService.create).not.toHaveBeenCalled();
    expect(mockClientesService.update).not.toHaveBeenCalled();
  });

  it('should handle error on submit', () => {
    component.ngOnInit();
    const error = new Error('Test error');
    mockClientesService.create.mockReturnValue(throwError(() => error));
    
    component.clienteForm.patchValue({
      nombre: 'Test Cliente',
      genero: 'Masculino',
      edad: 30,
      identificacion: '1234567890',
      direccion: 'Test Address',
      telefono: '0987654321',
      contrasena: 'password123',
      estado: true
    });

    component.onSubmit();
    
    setTimeout(() => {
      expect(component.errorMessage).toBe('Test error');
      expect(component.isSubmitting).toBe(false);
    }, 100);
  });

  it('should emit cancelled when onCancel is called', (done) => {
    component.cancelled.subscribe(() => {
      expect(true).toBeTruthy();
      done();
    });

    component.onCancel();
  });

  it('should return correct error message for field', () => {
    component.ngOnInit();
    
    const nombreControl = component.clienteForm.get('nombre');
    nombreControl?.markAsTouched();
    nombreControl?.setErrors({ required: true });
    
    expect(component.getFieldError('nombre')).toBe('Este campo es requerido');
    
    nombreControl?.setErrors({ minlength: { requiredLength: 3 } });
    expect(component.getFieldError('nombre')).toContain('Mínimo 3 caracteres');
  });
});

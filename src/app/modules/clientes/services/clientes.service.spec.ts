import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClientesService } from './clientes.service';
import { Cliente } from '@core/models';
import { environment } from '../../../../environments/environment';

describe('ClientesService', () => {
  let service: ClientesService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/clientes`;

  const mockClientes: Cliente[] = [
    {
      id: 1,
      nombre: 'Juan Pérez',
      genero: 'Masculino',
      edad: 30,
      identificacion: '1234567890',
      direccion: 'Calle 123',
      telefono: '0987654321',
      contrasena: 'password123',
      estado: true
    },
    {
      id: 2,
      nombre: 'María García',
      genero: 'Femenino',
      edad: 25,
      identificacion: '0987654321',
      direccion: 'Avenida 456',
      telefono: '1234567890',
      contrasena: 'password456',
      estado: true
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClientesService]
    });

    service = TestBed.inject(ClientesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should retrieve all clientes', () => {
      service.getAll().subscribe(clientes => {
        expect(clientes).toEqual(mockClientes);
        expect(clientes.length).toBe(2);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockClientes);
    });

    it('should handle error when retrieving clientes', () => {
      const errorMessage = 'Error del servidor';

      service.getAll().subscribe({
        next: () => fail('should have failed'),
        error: (error) => {
          expect(error.message).toContain('Error del servidor');
        }
      });

      const req = httpMock.expectOne(apiUrl);
      req.flush({ message: errorMessage }, { status: 500, statusText: 'Server Error' });
    });
  });

  describe('getById', () => {
    it('should retrieve a cliente by id', () => {
      const clienteId = 1;
      const mockCliente = mockClientes[0];

      service.getById(clienteId).subscribe(cliente => {
        expect(cliente).toEqual(mockCliente);
      });

      const req = httpMock.expectOne(`${apiUrl}/${clienteId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockCliente);
    });
  });

  describe('create', () => {
    it('should create a new cliente', () => {
      const newCliente: Cliente = {
        nombre: 'Pedro López',
        genero: 'Masculino',
        edad: 35,
        identificacion: '1122334455',
        direccion: 'Calle Nueva 789',
        telefono: '5544332211',
        contrasena: 'newpass123',
        estado: true
      };

      service.create(newCliente).subscribe(cliente => {
        expect(cliente).toEqual({ ...newCliente, id: 3 });
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newCliente);
      req.flush({ ...newCliente, id: 3 });
    });
  });

  describe('update', () => {
    it('should update an existing cliente', () => {
      const clienteId = 1;
      const updatedCliente: Cliente = {
        ...mockClientes[0],
        nombre: 'Juan Pérez Actualizado'
      };

      service.update(clienteId, updatedCliente).subscribe(cliente => {
        expect(cliente.nombre).toBe('Juan Pérez Actualizado');
      });

      const req = httpMock.expectOne(`${apiUrl}/${clienteId}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedCliente);
      req.flush(updatedCliente);
    });
  });

  describe('delete', () => {
    it('should delete a cliente', () => {
      const clienteId = 1;

      service.delete(clienteId).subscribe(response => {
        expect(response).toBeUndefined();
      });

      const req = httpMock.expectOne(`${apiUrl}/${clienteId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});

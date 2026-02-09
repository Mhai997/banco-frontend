# Arquitectura y Principios SOLID

## Arquitectura del Proyecto

El proyecto está estructurado siguiendo una **arquitectura modular** y **clean architecture**, organizando el código en capas bien definidas:

### Estructura de Capas

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│   (Components, Templates, Styles)       │
├─────────────────────────────────────────┤
│         Application Layer               │
│        (Services, State)                │
├─────────────────────────────────────────┤
│          Domain Layer                   │
│     (Models, Interfaces)                │
└─────────────────────────────────────────┘
```

## Principios SOLID Aplicados

### 1. **Single Responsibility Principle (SRP)**

Cada clase/componente tiene una única responsabilidad.

**Ejemplo - ClientesService:**
```typescript
// ✅ CORRECTO: Solo maneja operaciones HTTP de clientes
@Injectable({ providedIn: 'root' })
export class ClientesService {
  getAll(): Observable<Cliente[]> { }
  create(cliente: Cliente): Observable<Cliente> { }
  update(id: number, cliente: Cliente): Observable<Cliente> { }
  delete(id: number): Observable<void> { }
}
```

**Ejemplo - ClienteFormComponent:**
```typescript
// ✅ CORRECTO: Solo maneja la lógica del formulario
export class ClienteFormComponent {
  // Responsabilidad: Gestión de formulario
  initForm(): void { }
  onSubmit(): void { }
  getFieldError(fieldName: string): string { }
}
```

### 2. **Open/Closed Principle (OCP)**

Las clases están abiertas para extensión pero cerradas para modificación.

**Ejemplo - Servicio Base:**
```typescript
// Base service que puede ser extendido
export abstract class BaseHttpService<T> {
  protected abstract apiUrl: string;
  
  getAll(): Observable<T[]> {
    return this.http.get<T[]>(this.apiUrl);
  }
}

// Extensión sin modificar la clase base
@Injectable({ providedIn: 'root' })
export class ClientesService extends BaseHttpService<Cliente> {
  protected apiUrl = `${environment.apiUrl}/clientes`;
}
```

### 3. **Liskov Substitution Principle (LSP)**

Los objetos pueden ser reemplazados por instancias de sus subtipos sin alterar el funcionamiento.

**Ejemplo - Interfaces:**
```typescript
// Interfaz base
interface Entidad {
  id?: number;
  estado: boolean;
}

// Cliente implementa Entidad
interface Cliente extends Entidad {
  nombre: string;
  identificacion: string;
}

// Cuenta también implementa Entidad
interface Cuenta extends Entidad {
  numeroCuenta: string;
  saldo: number;
}

// Función que acepta cualquier Entidad
function activarEntidad<T extends Entidad>(entidad: T): T {
  return { ...entidad, estado: true };
}
```

### 4. **Interface Segregation Principle (ISP)**

Interfaces específicas en lugar de una interfaz general.

**Ejemplo:**
```typescript
// ❌ INCORRECTO: Interfaz muy grande
interface Operaciones {
  crear(): void;
  editar(): void;
  eliminar(): void;
  exportarPDF(): void;
  enviarEmail(): void;
}

// ✅ CORRECTO: Interfaces específicas
interface Creatable { crear(): void; }
interface Editable { editar(): void; }
interface Deletable { eliminar(): void; }
interface Exportable { exportarPDF(): void; }

// Los componentes solo implementan lo que necesitan
class ClienteComponent implements Creatable, Editable, Deletable {
  crear() { }
  editar() { }
  eliminar() { }
}

class ReporteComponent implements Exportable {
  exportarPDF() { }
}
```

### 5. **Dependency Inversion Principle (DIP)**

Depender de abstracciones, no de implementaciones concretas.

**Ejemplo:**
```typescript
// ✅ CORRECTO: Inyección de dependencias
export class ClientesListComponent {
  constructor(
    private clientesService: ClientesService // Dependencia inyectada
  ) {}
}

// ❌ INCORRECTO: Acoplamiento directo
export class ClientesListComponent {
  private clientesService = new ClientesService(); // Dependencia creada
}
```

## Patrones de Diseño Implementados

### 1. **Observer Pattern (RxJS)**

```typescript
// Uso de Observables para programación reactiva
this.clientesService.getAll()
  .pipe(takeUntil(this.destroy$))
  .subscribe({
    next: (data) => this.clientes = data,
    error: (error) => this.errorMessage = error.message
  });
```

### 2. **Singleton Pattern**

```typescript
// Servicios como singleton mediante providedIn: 'root'
@Injectable({ providedIn: 'root' })
export class ClientesService { }
```

### 3. **Strategy Pattern**

```typescript
// Diferentes estrategias de validación
const validators = {
  nombre: [Validators.required, Validators.minLength(3)],
  edad: [Validators.required, Validators.min(18), Validators.max(120)],
  telefono: [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]
};
```

### 4. **Template Method Pattern**

```typescript
// Componentes reutilizan el template del layout
<app-layout>
  <router-outlet></router-outlet>
</app-layout>
```

### 5. **Factory Pattern**

```typescript
// FormBuilder como factory de formularios
this.clienteForm = this.fb.group({
  nombre: ['', Validators.required],
  edad: ['', Validators.required]
});
```

## Clean Code - Buenas Prácticas

### Nombres Descriptivos

```typescript
// ✅ CORRECTO
const filteredClientes = this.clientes.filter(c => c.estado);

// ❌ INCORRECTO
const fc = this.c.filter(x => x.e);
```

### Funciones Pequeñas

```typescript
// ✅ CORRECTO: Una función, una responsabilidad
loadClientes(): void {
  this.isLoading = true;
  this.clientesService.getAll()
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (data) => this.handleSuccess(data),
      error: (error) => this.handleError(error)
    });
}

private handleSuccess(data: Cliente[]): void {
  this.clientes = data;
  this.isLoading = false;
}

private handleError(error: Error): void {
  this.errorMessage = error.message;
  this.isLoading = false;
}
```

### DRY (Don't Repeat Yourself)

```typescript
// ✅ CORRECTO: Componente reutilizable
<app-search-box
  placeholder="Buscar..."
  (searchChange)="onSearch($event)">
</app-search-box>

// Usado en múltiples módulos sin duplicar código
```

### Separación de Concerns

```typescript
// ✅ CORRECTO: Lógica separada
// Component: Lógica de presentación
export class ClientesListComponent { }

// Service: Lógica de negocio y HTTP
export class ClientesService { }

// Model: Estructura de datos
export interface Cliente { }
```

## Testing y Calidad

### Pirámide de Testing

```
       /\
      /  \      E2E Tests (0)
     /────\
    /      \    Integration Tests (0)
   /────────\
  /          \  Unit Tests (✅ Implementados)
 /────────────\
```

### Cobertura de Tests

- **Servicios HTTP:** Tests con HttpClientTestingModule
- **Componentes:** Tests de renderizado y lógica
- **Formularios:** Tests de validación
- **Componentes compartidos:** Tests de funcionalidad

### Ejemplo de Test

```typescript
it('should validate telefono pattern', () => {
  component.ngOnInit();
  
  const telefonoControl = component.clienteForm.get('telefono');
  
  // Caso inválido
  telefonoControl?.setValue('123');
  expect(telefonoControl?.hasError('pattern')).toBeTruthy();
  
  // Caso válido
  telefonoControl?.setValue('1234567890');
  expect(telefonoControl?.valid).toBeTruthy();
});
```

## Gestión de Estado

### Uso de BehaviorSubject

```typescript
private clientesSubject = new BehaviorSubject<Cliente[]>([]);
public clientes$ = this.clientesSubject.asObservable();

// Actualización del estado
getAll(): Observable<Cliente[]> {
  return this.http.get<Cliente[]>(this.apiUrl).pipe(
    tap(clientes => this.clientesSubject.next(clientes))
  );
}
```

## Manejo de Errores

### Centralizado y Consistente

```typescript
private handleError(error: HttpErrorResponse): Observable<never> {
  let errorMessage = 'Ha ocurrido un error';
  
  if (error.error instanceof ErrorEvent) {
    errorMessage = `Error: ${error.error.message}`;
  } else {
    errorMessage = error.error?.message || `Error del servidor: ${error.status}`;
  }
  
  return throwError(() => new Error(errorMessage));
}
```

## Performance

### Lazy Loading

```typescript
// Módulos cargados bajo demanda
{
  path: 'clientes',
  loadChildren: () => import('./modules/clientes/clientes.module')
    .then(m => m.ClientesModule)
}
```

### OnPush Change Detection (Optimización futura)

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### Unsubscribe Pattern

```typescript
private destroy$ = new Subject<void>();

ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}

// Uso
this.service.getData()
  .pipe(takeUntil(this.destroy$))
  .subscribe();
```

## Seguridad

- **Validación de entrada:** Todos los formularios con validaciones
- **TypeScript strict mode:** Activo
- **Sanitización:** Angular sanitiza automáticamente
- **HTTPS:** En producción (configurar en servidor)

## Accesibilidad

- Labels asociados a inputs
- Mensajes de error claros
- Navegación por teclado
- Contraste de colores adecuado

---

Este proyecto demuestra la aplicación práctica de principios SOLID y clean code en una aplicación Angular real.

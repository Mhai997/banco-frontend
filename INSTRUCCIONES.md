# Instrucciones de Instalación y Ejecución

## Proyecto Frontend Angular - Sistema Bancario

### Requisitos Previos

- Node.js v18 o superior
- npm v9 o superior
- Angular CLI v17 o superior

### Instalación

1. **Navegar al directorio del proyecto:**
   ```bash
   cd C:\Users\dagonzal\PLAT2024\upgrade\banco-frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

### Ejecución del Proyecto

1. **Modo Desarrollo:**
   ```bash
   npm start
   ```
   La aplicación estará disponible en: `http://localhost:4200/`

2. **Compilar para Producción:**
   ```bash
   npm run build
   ```
   Los archivos compilados estarán en la carpeta `dist/`

### Testing

1. **Ejecutar todas las pruebas unitarias:**
   ```bash
   npm test
   ```

2. **Ejecutar pruebas en modo watch:**
   ```bash
   npm run test:watch
   ```

3. **Generar reporte de cobertura:**
   ```bash
   npm run test:coverage
   ```
   El reporte se generará en la carpeta `coverage/`

### Estructura del Proyecto

```
banco-frontend/
├── src/
│   ├── app/
│   │   ├── core/                    # Servicios singleton y modelos
│   │   │   └── models/              # Interfaces y modelos de datos
│   │   ├── shared/                  # Componentes compartidos
│   │   │   └── components/          # Layout, search-box, modals, etc.
│   │   └── modules/                 # Módulos de funcionalidades
│   │       ├── clientes/            # CRUD de Clientes
│   │       ├── cuentas/             # CRUD de Cuentas
│   │       ├── movimientos/         # CRUD de Movimientos
│   │       └── reportes/            # Reportes con exportación PDF
│   ├── environments/                # Configuración de entornos
│   └── styles.css                   # Estilos globales
├── angular.json                     # Configuración de Angular
├── jest.config.js                   # Configuración de Jest
├── package.json                     # Dependencias del proyecto
└── tsconfig.json                    # Configuración de TypeScript
```

### Características Implementadas

✅ **Clean Code y SOLID:**
- Single Responsibility: Cada componente tiene una única responsabilidad
- Dependency Injection: Servicios inyectados mediante DI
- Interfaces claras y bien definidas
- Código modular y reutilizable

✅ **Pruebas Unitarias con Jest:**
- Tests de servicios HTTP
- Tests de componentes
- Tests de validaciones de formularios
- Cobertura de código

✅ **Sin Frameworks de UI:**
- CSS puro personalizado
- Diseño responsive
- Animaciones CSS nativas
- Variables CSS para theming

✅ **Funcionalidades Completas:**
- CRUD de Clientes, Cuentas y Movimientos
- Búsqueda rápida en todas las tablas
- Validaciones en pantalla
- Reportes con filtros
- Exportación a PDF
- Navegación con sidebar
- Modales reutilizables

### Módulos del Sistema

#### 1. Clientes
- Crear, editar, eliminar y listar clientes
- Validaciones: nombre, edad (18-120), identificación, teléfono
- Búsqueda por nombre, identificación o teléfono

#### 2. Cuentas
- CRUD completo de cuentas bancarias
- Asociación con clientes
- Tipos: Ahorros, Corriente
- Control de saldo inicial y estado

#### 3. Movimientos
- Registro de transacciones
- Tipos: Depósito, Retiro, Transferencia
- Cálculo automático de saldos
- Visualización por fecha y cuenta

#### 4. Reportes
- Estado de cuenta por cliente y rango de fechas
- Visualización tabular con totales
- Exportación a PDF con jsPDF
- Filtros dinámicos

### API Backend

El proyecto está configurado para consumir una API REST en:
- **Development:** `http://localhost:8080/api`
- **Production:** `http://localhost:8080/api`

Modificar en `src/environments/environment.ts` según sea necesario.

### Endpoints Esperados

```
GET    /api/clientes           - Listar todos los clientes
GET    /api/clientes/{id}      - Obtener un cliente
POST   /api/clientes           - Crear cliente
PUT    /api/clientes/{id}      - Actualizar cliente
DELETE /api/clientes/{id}      - Eliminar cliente

GET    /api/cuentas            - Listar todas las cuentas
GET    /api/cuentas/{id}       - Obtener una cuenta
POST   /api/cuentas            - Crear cuenta
PUT    /api/cuentas/{id}       - Actualizar cuenta
DELETE /api/cuentas/{id}       - Eliminar cuenta

GET    /api/movimientos        - Listar todos los movimientos
GET    /api/movimientos/{id}   - Obtener un movimiento
POST   /api/movimientos        - Crear movimiento
PUT    /api/movimientos/{id}   - Actualizar movimiento
DELETE /api/movimientos/{id}   - Eliminar movimiento

GET    /api/reportes?clienteId=&fechaInicio=&fechaFin= - Reporte estado de cuenta
```

### Notas Importantes

1. **Instalación de Angular CLI (si no está instalado):**
   ```bash
   npm install -g @angular/cli@17
   ```

2. **Variables de Entorno:**
   - Modificar `src/environments/environment.ts` para desarrollo
   - Modificar `src/environments/environment.prod.ts` para producción

3. **Navegadores Compatibles:**
   - Chrome (últimas 2 versiones)
   - Firefox (últimas 2 versiones)
   - Edge (últimas 2 versiones)
   - Safari (últimas 2 versiones)

### Solución de Problemas

**Error: Cannot find module '@angular/core':**
```bash
npm install
```

**Error de puerto ocupado:**
```bash
ng serve --port 4300
```

**Problemas con Jest:**
```bash
npm install --save-dev jest jest-preset-angular @types/jest
```

### Contacto y Soporte

Para problemas o preguntas sobre el proyecto, consultar la documentación de Angular:
- https://angular.io/docs
- https://jestjs.io/docs/getting-started

---

**Desarrollado con:**
- Angular 17
- TypeScript 5.2
- Jest 29
- jsPDF 2.5
- RxJS 7.8

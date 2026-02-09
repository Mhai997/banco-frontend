# Banco Frontend

Aplicación bancaria desarrollada en Angular con arquitectura limpia y SOLID.

## Características

- ✅ Angular 17
- ✅ Testing con Jest
- ✅ Clean Code y principios SOLID
- ✅ Sin frameworks de UI (CSS puro)
- ✅ CRUD para Clientes, Cuentas y Movimientos
- ✅ Reportes con exportación a PDF
- ✅ Búsqueda rápida en tablas
- ✅ Validaciones en pantalla

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200/`

## Testing

```bash
# Ejecutar tests
npm test

# Tests en modo watch
npm run test:watch

# Cobertura de tests
npm run test:coverage
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── core/              # Servicios singleton y guards
│   ├── shared/            # Componentes y utilidades compartidas
│   └── modules/           # Módulos de funcionalidades
│       ├── clientes/
│       ├── cuentas/
│       ├── movimientos/
│       └── reportes/
```

## Arquitectura

El proyecto sigue los principios de Clean Code y SOLID:

- **Single Responsibility**: Cada componente y servicio tiene una única responsabilidad
- **Open/Closed**: Extensible mediante interfaces y herencia
- **Liskov Substitution**: Uso correcto de interfaces y contratos
- **Interface Segregation**: Interfaces específicas y pequeñas
- **Dependency Inversion**: Inyección de dependencias en toda la aplicación

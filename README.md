# VaultBank - Frontend Angular

Aplicación Angular standalone para la banca digital VaultBank con simulador de productos financieros.

## Stack Tecnológico

- **Angular 18** - Framework frontend
- **TypeScript 5.4** - Lenguaje
- **RxJS 7.8** - Manejo reactivo
- **Reactive Forms** - Formularios

## Estructura del Proyecto

```
src/
├── app/
│   ├── core/
│   │   ├── guards/       # Guards de autenticación y roles
│   │   ├── interceptors/ # HTTP interceptor con JWT
│   │   └── services/     # AuthService, ApiService
│   ├── auth/
│   │   └── pages/        # Login, Register
│   ├── dashboard/
│   │   └── pages/        # Dashboard principal
│   ├── productos/
│   │   └── pages/        # Lista y crear productos
│   ├── transacciones/
│   │   └── pages/        # Operaciones bancarias
│   ├── simulador/
│   │   └── pages/        # Simulador de productos
│   ├── admin/
│   │   └── pages/        # Panel administrativo
│   └── shared/
│       └── components/   # Componentes reutilizables
├── environments/         # Configuración por ambiente
└── styles.css           # CSS global
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm start
```

Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente.

## Build

```bash
npm run build
```

El proyecto se compilará en la carpeta `dist/vaultbank`.

## Componentes Principales

- **LoginComponent** - Autenticación de usuarios
- **RegisterComponent** - Registro de nuevos usuarios
- **DashboardComponent** - Panel de control
- **ListaProductosComponent** - Gestión de productos financieros
- **OperacionComponent** - Depósito, retiro, transferencias
- **SimuladorComponent** - Simulador de préstamos, CDT y ahorro
- **AdminDashboardComponent** - Panel administrativo

## Autenticación

- JWT con access token (1h) y refresh token (24h)
- AuthGuard para proteger rutas
- RoleGuard para acceso por roles (ADMIN, ASESOR, CAJERO, CLIENTE)
- Almacenamiento de tokens en localStorage

## API Backend

Configurada en `src/environments/environment.ts`:
- Desarrollo: `http://localhost:8080/api`
- Producción: `https://vaultbank-backend.onrender.com/api`

## Despliegue

La aplicación está lista para desplegarse en Vercel.

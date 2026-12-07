
# GestorTech - Sistema de Gestión de Inventario

## 1. Descripción del proyecto

GestorTech es un sistema de gestión de inventario para una tienda. Su frontend permite administrar productos, registrar ventas, consultar el historial de ventas y gestionar usuarios mediante una interfaz sencilla e intuitiva.

El frontend está desarrollado con React y se comunica con el backend mediante solicitudes HTTP utilizando Axios.

## 2. Integrantes y roles

- **Orlando Roger Fernandez Flores** - Product Owner.
- **Fernando Mollinedo Mamani** - Dev Frontend A (Login + Rutas).
- **Madeleen Quispe Guarachi** - Dev Frontend B (Vistas + README).

## 3. Tecnologías utilizadas

- **React 19:** biblioteca utilizada para construir la interfaz de usuario.
- **Vite:** herramienta para ejecutar y desarrollar el proyecto.
- **JavaScript:** lenguaje de programación utilizado.
- **Axios:** permite realizar solicitudes HTTP al backend.
- **React Router DOM:** permite navegar entre las diferentes páginas.
- **React Hot Toast:** muestra mensajes de confirmación y errores.
- **Lucide React:** proporciona iconos para la interfaz.
- **CSS:** permite dar estilos y diseño a las páginas.
- **ESLint:** ayuda a identificar posibles errores en el código.
- **Git y GitHub:** permiten controlar las versiones y trabajar en equipo.

## 4. Arquitectura y funcionamiento del frontend

El frontend es la parte visual del sistema, donde el usuario puede interactuar con las diferentes funcionalidades.

La comunicación entre el frontend y el backend funciona de la siguiente manera:

1. El usuario realiza una acción desde la interfaz, como iniciar sesión, registrar una venta o consultar productos.
2. React administra los componentes y las acciones realizadas por el usuario.
3. Axios envía una solicitud HTTP al backend.
4. El backend procesa la solicitud y devuelve una respuesta.
5. El frontend recibe la respuesta y actualiza la información que se muestra en pantalla.

**Flujo de comunicación:**

Usuario → Interfaz React → Axios → Backend → Respuesta → Actualización de la interfaz.

## 5. Estructura del frontend

La organización principal del proyecto es la siguiente:

```text
frontend-inventario/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Productos.jsx
│   │   ├── Ventas.jsx
│   │   ├── Historial.jsx
│   │   └── Usuarios.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 6. Descripción de los principales archivos

### main.jsx

Es el punto de entrada de la aplicación. Se encarga de renderizar React y envolver la aplicación con el proveedor de autenticación. También permite mostrar notificaciones mediante React Hot Toast.

### App.jsx

Contiene las rutas principales del sistema y organiza la navegación entre las páginas. También controla el acceso a las vistas según la sesión y el rol del usuario.

### AuthContext.jsx

Administra la autenticación del usuario. Guarda los datos de la sesión, permite iniciar y cerrar sesión y comparte la información del usuario con los demás componentes.

### Login.jsx

Contiene el formulario de inicio de sesión. Solicita el nombre de usuario y la contraseña, y envía los datos al backend para verificar el acceso.

### api.js

Configura Axios para realizar las solicitudes al backend. También agrega automáticamente el token de autenticación en las solicitudes cuando existe una sesión iniciada.

### index.css

Contiene los estilos generales de la aplicación, como colores, botones, formularios, tablas, tarjetas y otros elementos visuales.

### vite.config.js

Contiene la configuración de Vite y permite utilizar React durante el desarrollo del proyecto.

### .gitignore

Indica qué archivos y carpetas no deben incluirse en el repositorio, como node_modules, archivos de entorno y carpetas generadas durante la compilación.

## 7. Funcionalidades del frontend

### Inicio de sesión

Permite que los usuarios ingresen al sistema mediante su nombre de usuario y contraseña. El acceso depende de la validación realizada por el backend.

### Dashboard

Presenta un resumen de la información principal del inventario y las ventas, facilitando la visualización de los datos importantes.

### Gestión de productos

Permite consultar, registrar, editar y administrar los productos del inventario, incluyendo información como nombre, precio y stock.

### Gestión de ventas

Permite registrar ventas y seleccionar los productos correspondientes. La información se envía al backend para su procesamiento.

### Historial de ventas

Permite consultar las ventas registradas y visualizar su información. También ofrece la opción de anular una venta cuando corresponde.

### Gestión de usuarios

Permite consultar, registrar, editar y cambiar el estado de los usuarios del sistema. Esta sección está disponible para el rol de administrador.

## 8. Comunicación con el backend

El frontend utiliza Axios para comunicarse con el backend mediante diferentes endpoints.

Algunas de las rutas utilizadas son:

| Método | Endpoint | Función |
|---|---|---|
| POST | /auth/login | Iniciar sesión |
| GET | /auth/usuarios | Consultar usuarios |
| POST | /auth/registro | Registrar usuarios |
| PUT | /auth/usuarios/:id | Editar usuarios |
| PUT | /auth/usuarios/:id/estado | Cambiar estado de usuarios |
| GET | /ventas/resumen | Consultar resumen de ventas |
| GET | /ventas | Consultar ventas |
| PUT | /ventas/:id/anular | Anular una venta |

Estas solicitudes permiten que el frontend obtenga y envíe información al backend para realizar las operaciones del sistema.

## 9. Autenticación y control de acceso

El sistema utiliza un contexto de autenticación mediante AuthContext para administrar la sesión del usuario.

Cuando se inicia sesión correctamente:

- Se guarda el token de autenticación en localStorage.
- Se guardan los datos del usuario.
- Axios utiliza el token para realizar solicitudes protegidas.
- Las rutas verifican si existe una sesión iniciada.
- Algunas opciones de navegación se muestran según el rol del usuario.

De esta manera, el sistema controla el acceso a las diferentes funcionalidades.

## 10. Configuración de la conexión

El proyecto cuenta con un archivo `.env` que contiene la dirección prevista para la conexión con el backend:

```env
VITE_API_URL=http://localhost:3000/api
```

Actualmente, el archivo `api.js` tiene configurada directamente la dirección:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});
```

Para utilizar la variable del archivo `.env`, se debe configurar Axios mediante `import.meta.env.VITE_API_URL`.

## 11. Regla de negocio

El sistema debe cumplir con las siguientes reglas relacionadas con el inventario y las ventas:

- El stock de los productos nunca debe quedar en negativo.
- Una venta que contiene varios productos debe procesarse de forma atómica.
- Si uno de los productos no tiene stock suficiente, la venta completa debe cancelarse.
- Si la venta se cancela, no se debe descontar el stock de ningún producto.

Estas reglas son controladas por el backend para mantener la integridad de la información.

## 12. Repositorio del proyecto

GitHub:

https://github.com/TOM0KI18/frontend-inventario

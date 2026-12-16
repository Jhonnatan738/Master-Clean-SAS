<h1 align="center">Master Clean S.A.S — Sitio Web</h1>

<p align="center">
  <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" />
  <img src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/tailwindcss-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

## Sobre el Proyecto

Sitio web corporativo de una empresa de servicios de aseo y limpieza para hogares. La página presenta los planes de servicio, la información de la empresa y las experiencias de sus clientes, y permite agregar planes a un carrito y agendar una cita desde el mismo sitio.

Es una aplicación de una sola página construida con **React 19** y **Vite**, con estilos en **Tailwind CSS 4**, pruebas automatizadas con **Vitest** y despliegue en **Vercel**. 

## Tech Stack

| Herramienta | Tecnología |
| :--- | :--- |
| **Interfaz** | ![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61DAFB) Componentes funcionales, hooks y Context API |
| **Compilación** | ![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white) Servidor de desarrollo y build de producción |
| **Estilos** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) (plugin de Vite) + CSS propio con variables de marca |
| **Pruebas** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white) + Testing Library (jsdom) |
| **Calidad** | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) con reglas de React Hooks |
| **Iconografía y tipografía** | React Icons (Font Awesome 6) · Google Fonts (Inter) |
| **Contenedor** | ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) Build multi-etapa servido con Nginx Alpine (~22 MB) |
| **CI** | ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) Lint, pruebas, build y validación del contenedor |
| **Despliegue** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

## Secciones del Sitio

* **Inicio:** carrusel con tres mensajes e imágenes que rotan cada 10 segundos, con controles manuales y pausa al pasar el cursor.
* **Planes de Servicio:** tarjetas con el detalle de cada paquete y el botón para agregarlo al carrito.
* **Nosotros:** misión, visión y esencia de la empresa.
* **Experiencias:** carrusel de testimonios de clientes que se adapta al ancho de la pantalla.
* **Contacto:** redes sociales (Facebook, Instagram, X, TikTok y WhatsApp) y correo electrónico.


## Funcionalidades

- ✅ **Carrito de compras:** agregar planes, seleccionar, eliminar y ver el total en pesos colombianos, con contador animado y notificaciones.
- ✅ **Agendamiento de citas:** formulario con nombres, teléfono, correo, dirección, fecha y hora. La fecha mínima es el día siguiente, de acuerdo con las condiciones del servicio.
- ✅ **Validaciones:** formato de correo electrónico y teléfono de 10 dígitos, con mensajes de error en cada campo.
- ✅ **Condiciones y términos:** modales con las condiciones para solicitar el servicio y la política de tratamiento de datos personales.
- ✅ **Diseño adaptable:** menú hamburguesa en móvil, encabezado flotante en escritorio y resaltado de la sección activa al desplazarse.
- ✅ **Accesibilidad:** cierre de modales con `Esc`, foco visible y respeto por la preferencia de movimiento reducido (`prefers-reduced-motion`).


## Ejecución Local

Requiere **Node.js 20.19+** (o 22.12+).

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Build de producción en la carpeta `dist/` |
| `npm run preview` | Sirve el build de producción en `http://localhost:4173` |
| `npm test` | Ejecuta las pruebas con Vitest |
| `npm run lint` | Revisa el código con ESLint |

## Ejecución con Docker

Solo requiere Docker. Funciona igual en Windows, macOS y Linux:

```bash
docker compose up -d
```

La aplicación queda disponible en `http://localhost:8080`. Para detenerla:

```bash
docker compose down
```

La imagen compila el proyecto con Node 24 y sirve únicamente los archivos estáticos con Nginx Alpine, por lo que la imagen final pesa alrededor de 22 MB.

## Pruebas

Las pruebas cubren el carrusel, el carrito (agregar, seleccionar, eliminar y total), las validaciones del formulario de pago, el flujo completo de compra, el cierre de modales apilados con `Esc` y las utilidades de formato y validación.

## Integración Continua

1. **pruebas:** instala dependencias y ejecuta ESLint, Vitest y el build de producción.
2. **docker:** construye la imagen, levanta el contenedor, espera a que esté saludable y valida que respondan la página principal, el logo, la imagen de PSE y los archivos JS y CSS generados.


<p align="center">
Desarrollado por <a href="https://www.jhonnatanposada.dev/" target="_blank">Jhonnatan Posada</a>
</p>

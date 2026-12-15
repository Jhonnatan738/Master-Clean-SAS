<h1 align="center">Master Clean S.A.S — Sitio Web</h1>

<p align="center">
  <img src="https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/tailwindcss-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

## Sobre el Proyecto

Sitio web corporativo de **Master Clean S.A.S**, empresa de servicios de aseo y limpieza para hogares ubicada en **Bogotá, Colombia**. La página presenta los planes de servicio, la información de la empresa y las experiencias de sus clientes, y permite agregar planes a un carrito y agendar una cita desde el mismo sitio.

Es un sitio estático de una sola página, construido con HTML, CSS y JavaScript sin frameworks ni proceso de compilación, y desplegado en **Vercel**.

## Tech Stack

| Herramienta | Tecnología |
| :--- | :--- |
| **Estructura** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) Semántico y accesible (roles ARIA, navegación por teclado) |
| **Estilos** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) (CDN) + CSS propio con variables de marca |
| **Interactividad** | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) Vanilla (ES6+) |
| **Iconografía y tipografía** | Font Awesome 6 · Google Fonts (Inter) |
| **Despliegue** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

## Secciones del Sitio

* **Inicio:** carrusel con tres mensajes e imágenes que rotan cada 10 segundos, con controles manuales y pausa al pasar el cursor.
* **Planes de Servicio:** tarjetas con el detalle de cada paquete y el botón para agregarlo al carrito.
* **Nosotros:** misión, visión y esencia de la empresa.
* **Experiencias:** carrusel de testimonios de clientes que se adapta al ancho de la pantalla.
* **Contacto:** redes sociales (Facebook, Instagram, X, TikTok y WhatsApp) y correo electrónico.

## Planes de Servicio

| Plan | Precio | Alcance |
| :--- | :--- | :--- |
| **Paquete Básico** | $90.000 COP | Limpieza general de áreas comunes, pisos, baños y cocina (4 horas de servicio) |
| **Paquete Plus+** | $150.000 COP | Servicios del paquete básico más limpieza profunda |
| **Paquete Gold** | $200.000 COP | Limpieza completa, detallada y profunda; incluye todo el paquete Plus+ |

## Funcionalidades

- ✅ **Carrito de compras:** agregar planes, seleccionar, eliminar y ver el total en pesos colombianos, con contador animado y notificaciones.
- ✅ **Agendamiento de citas:** formulario con nombres, teléfono, correo, dirección, fecha y hora. La fecha mínima es el día siguiente, de acuerdo con las condiciones del servicio.
- ✅ **Validaciones:** formato de correo electrónico y teléfono de 10 dígitos, con mensajes de error en cada campo.
- ✅ **Condiciones y términos:** modales con las condiciones para solicitar el servicio y la política de tratamiento de datos personales.
- ✅ **Diseño adaptable:** menú hamburguesa en móvil, encabezado flotante en escritorio y resaltado de la sección activa al desplazarse.
- ✅ **Accesibilidad:** cierre de modales con `Esc`, foco visible y respeto por la preferencia de movimiento reducido (`prefers-reduced-motion`).

> [!NOTE]
> El carrito se mantiene en memoria durante la visita y el pago es una simulación: al confirmar la cita se muestra el mensaje de redirección a PSE, pero no hay una pasarela de pagos ni un backend conectado.

## Estructura del Proyecto

```
Master-Clean-SAS/
├── assets/
│   ├── favicon.ico
│   └── logo.svg
├── css/
│   └── index.css      Estilos propios, animaciones y diseño adaptable
├── js/
│   └── index.js       Carruseles, menú, carrito, modales y validaciones
├── index.html         Página principal
├── vercel.json        Configuración del despliegue
└── PAGINA WEB.docx    Contenido base entregado por la empresa
```

## Ejecución Local

No requiere instalación ni compilación. Basta con abrir `index.html` en el navegador, o servir la carpeta con cualquier servidor estático:

```bash
npx serve .
```

## Despliegue

El sitio se publica en **Vercel** como sitio estático. Cada `push` a la rama `main` genera un nuevo despliegue automáticamente.

<p align="center">
Desarrollado por <a href="https://jhonnatanposada.dev/" target="_blank">Jhonnatan Posada</a>
</p>

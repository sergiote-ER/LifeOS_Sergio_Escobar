# LifeOS — Sistema de Gestión Personal y Productividad

**LifeOS** es una aplicación web intuitiva, moderna y ligera diseñada como un dashboard de gestión personal. Permite a los usuarios organizar tareas diarias, hacer un seguimiento de sus gastos y planificar eventos futuros desde un único panel de control (*dashboard*) unificado.

El proyecto ha sido diseñado siguiendo una filosofía de diseño **Clean UI / Minimalista** (inspirada en las interfaces nativas de ecosistemas modernos como macOS e iOS) y una arquitectura frontend sólida basada en **HTML5, CSS3 y JavaScript Vainilla (ES6+)**, manteniendo la persistencia de datos del lado del cliente sin dependencias de backend externas.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu sistema:

- **Node.js** (versión 14.x o superior recomendada)
- **npm** (incluido habitualmente junto con Node.js)

## Instalación y Puesta en Marcha

Sigue estos pasos para instalar y ejecutar el proyecto en tu máquina local:

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd lifeos
```

### 2. Instalar las dependencias del proyecto

Ejecuta el siguiente comando en la terminal para instalar las dependencias necesarias:

```bash
npm install
```

### 3. Iniciar el servidor de desarrollo

Para levantar el proyecto y visualizarlo en el navegador con recarga en vivo (Live Reload), ejecuta:

```bash
npm run dev
```

El servidor local se iniciará normalmente en `http://localhost:5173` (el puerto está indicado en la consola). Abre esa dirección en tu navegador para interactuar con la aplicación.

## Estructura del Proyecto

```text
LifeOS/
│
├── docs/
│   ├── briefing.md
│   ├── funcionalidades.md
│   ├── viabilidad.md
│   ├── incertidumbres.md
│   ├── necesidades.md
│   └── ia-prompt.md
│
├── html/
│   ├── tareas.html
│   ├── gastos.html
│   └── planes.html
│
├── public/
│       ├──favicon.svg
│       └──icons.svg
│
├── src/
│   ├──assets/
│   │   ├──hero.png
│   │   ├──javascript.svg
│   │   └──vite.svg
│   │
│   ├──counter.js
│   ├──main.js
│   └──style.css
│
├── index.html
│
└── README.md
```

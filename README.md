# Wikip Landing - ISP Service Provider

Una landing page moderna y atractiva para un proveedor de servicios de internet (ISP), construida con React, Vite y Tailwind CSS siguiendo las mejores prácticas de desarrollo web.

## 🚀 Qué hace el proyecto

Wikip Landing es una página de aterrizaje completa para un proveedor de servicios de internet que incluye:

- **Header profesional** con logo y navegación responsive
- **Sección Hero** con mensaje de bienvenida y imagen promocional
- **Servicios destacados** con iconos y descripciones detalladas  
- **Planes de servicio** con imágenes y botones de WhatsApp
- **Estadísticas animadas** con contadores que se incrementan al cargar
- **Diseño responsive** optimizado para todos los dispositivos
- **Paleta de colores de marca** con azul eléctrico y celeste
- **Integraciones con WhatsApp** para contacto directo

## 🎨 Características del Diseño

### Paleta de Colores de Marca
- **Azul Eléctrico**: `#004385` (C: 100 M: 80 Y: 10 K: 10)
- **Celeste**: `#63B2E5` (C: 80 M: 0 Y: 0 K: 0)

### Componentes Principales
- **Header**: Navegación fija con logo y menú responsive
- **Hero Section**: Imagen de portada con call-to-action
- **Services Section**: 6 servicios destacados con iconos
- **Plans Section**: 6 planes de servicio con botones de WhatsApp
- **Stats Section**: Contadores animados de clientes satisfechos
- **Footer**: Información de contacto y enlaces sociales

## 🛠️ Cómo ejecutar el proyecto

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd wikip-landing
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```
   
   El proyecto estará disponible en [http://localhost:3000](http://localhost:3000)

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Vista previa de la construcción**
   ```bash
   npm run preview
   ```

## 📁 Estructura del proyecto

```
wikip-landing/
├── public/
│   └── wikip-assets/           # Assets del proyecto
│       ├── logo.png           # Logo transparente
│       ├── logo.jpg           # Logo con fondo
│       ├── hero-image.jpg     # Imagen hero desktop
│       ├── hero-image-mobile.jpg # Imagen hero móvil
│       └── plans/             # Imágenes de planes
│           ├── 1.jpg          # Plan Básico
│           ├── 2.jpg          # Plan Familia
│           ├── 3.jpg          # Plan Premium
│           ├── 4.jpg          # Plan Empresarial
│           ├── 5.jpg          # Plan Gaming
│           └── 6.jpg          # Plan Estudiante
├── src/
│   ├── components/            # Componentes de la landing
│   │   ├── Header.jsx         # Navegación principal
│   │   ├── HeroSection.jsx    # Sección de portada
│   │   ├── ServicesSection.jsx # Servicios destacados
│   │   ├── PlansSection.jsx   # Planes de servicio
│   │   ├── StatsSection.jsx   # Estadísticas animadas
│   │   ├── Footer.jsx         # Pie de página
│   │   ├── Button.jsx         # Componente de botón
│   │   ├── Card.jsx           # Componente de tarjeta
│   │   ├── ContactForm.jsx    # Formulario de contacto
│   │   └── index.js           # Exportaciones
│   ├── hooks/                 # Custom hooks
│   │   └── useCountUp.js      # Hook para contadores animados
│   ├── pages/                 # Páginas de la aplicación
│   │   ├── ISPLanding.jsx     # Landing principal del ISP
│   │   └── Home.jsx           # Página original (backup)
│   ├── lib/                   # Configuraciones y esquemas
│   │   └── validations.js     # Esquemas de validación con Zod
│   ├── utils/                 # Funciones utilitarias
│   │   └── helpers.js         # Funciones de ayuda
│   ├── App.jsx                # Componente principal
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Estilos globales con Tailwind
├── index.html                 # Plantilla HTML
├── package.json               # Dependencias y scripts
├── vite.config.js             # Configuración de Vite
├── tailwind.config.js         # Configuración de Tailwind CSS
├── postcss.config.js          # Configuración de PostCSS
└── README.md                  # Este archivo
```

## 📦 Dependencias utilizadas

### Dependencias principales

- **react** (^18.2.0): Biblioteca para construir interfaces de usuario
- **react-dom** (^18.2.0): Renderizado de React para el DOM
- **react-router-dom** (^6.20.1): Enrutamiento para aplicaciones React
- **axios** (^1.6.2): Cliente HTTP para realizar peticiones
- **@heroicons/react** (^2.0.18): Iconos para React
- **react-hook-form** (^7.48.2): Manejo eficiente de formularios
- **zod** (^3.22.4): Validación de esquemas TypeScript-first
- **@hookform/resolvers** (^3.3.2): Resolvers para react-hook-form
- **clsx** (^2.0.0): Utilidad para concatenar clases CSS

### Dependencias de desarrollo

- **vite** (^5.0.8): Herramienta de construcción rápida
- **tailwindcss** (^3.4.0): Framework CSS utility-first
- **postcss** (^8.4.32): Herramienta para transformar CSS
- **autoprefixer** (^10.4.16): Plugin de PostCSS para prefijos CSS
- **@vitejs/plugin-react** (^4.2.1): Plugin de Vite para React
- **eslint**: Linter para JavaScript/React
- **jest** y **@testing-library/react**: Herramientas de testing

## 🎨 Características técnicas

### Configuración de módulos ES
- Proyecto configurado con `"type": "module"` para compatibilidad moderna
- Uso de sintaxis ES6+ en todos los archivos de configuración

### Tailwind CSS
- Versión 3.4.x para máxima estabilidad
- Configuración optimizada para React/Vite
- Clases utilitarias personalizadas con `@apply`

### Estructura de componentes
- Componentes modulares y reutilizables
- Uso de `clsx` para clases condicionales
- Props tipadas para mejor desarrollo

### Validación de formularios
- Esquemas de validación con Zod
- Integración seamless con react-hook-form
- Mensajes de error personalizados en español

## 🤝 Cómo contribuir al proyecto

1. **Fork el proyecto**
2. **Crear una rama para tu feature**
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```
3. **Commit tus cambios**
   ```bash
   git commit -m 'Añadir nueva funcionalidad'
   ```
4. **Push a la rama**
   ```bash
   git push origin feature/nueva-funcionalidad
   ```
5. **Abrir un Pull Request**

### Convenciones de código

- Usar ESLint para mantener consistencia en el código
- Seguir las convenciones de nomenclatura de React
- Documentar funciones complejas
- Escribir tests para nuevas funcionalidades

### Scripts disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Vista previa de la construcción
- `npm run lint`: Ejecuta el linter

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si encuentras algún problema o tienes preguntas:

1. Revisa los [issues existentes](../../issues)
2. Crea un nuevo issue si no encuentras solución
3. Proporciona información detallada sobre el problema

---

**Construido con ❤️ usando React y Tailwind CSS**

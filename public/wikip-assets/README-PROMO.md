# Imágenes Promocionales - Modal Wikip.Net

## Archivos necesarios

Para que el modal promocional funcione correctamente, necesitas agregar las siguientes imágenes:

### 1. promo-1.jpg
- **Descripción**: Primera imagen promocional con Wikip TV 200 Megas
- **Contenido**: TV con deportes, precios, instalación gratis, canales Zapping
- **Dimensiones**: 1920x1080px (recomendado)
- **Ubicación**: `/public/wikip-assets/promo-1.jpg`

### 2. promo-2.jpg  
- **Descripción**: Segunda imagen promocional con énfasis en fibra óptica
- **Contenido**: Similar a la primera pero con elementos gráficos de fibra óptica
- **Dimensiones**: 1920x1080px (recomendado)
- **Ubicación**: `/public/wikip-assets/promo-2.jpg`

## Cómo agregar las imágenes

1. Guarda las imágenes promocionales que me enviaste
2. Renómbralas como `promo-1.jpg` y `promo-2.jpg`
3. Colócalas en la carpeta `/public/wikip-assets/`
4. Elimina los archivos `.txt` placeholder
5. El modal debería mostrar las imágenes automáticamente

## Funcionalidades del modal

- ✅ Se abre automáticamente 2 segundos después de cargar la página
- ✅ Cambia automáticamente entre imágenes cada 5 segundos
- ✅ Se puede navegar manualmente entre imágenes
- ✅ Se puede cerrar con ESC, click en backdrop, o botón X
- ✅ Botón de WhatsApp directo para conversiones
- ✅ Solo se muestra una vez por sesión de navegador
- ✅ Totalmente responsive (móvil y desktop)
- ✅ Animaciones suaves y profesionales

## Personalización

Si necesitas modificar el comportamiento del modal, puedes editar:
- `/src/components/PromoModal.jsx` - Componente principal
- `/src/hooks/usePromoModal.js` - Lógica de estado y tiempo

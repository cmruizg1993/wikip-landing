# Documentos de Planes y Promociones

Esta carpeta contiene los documentos oficiales de planes y promociones de Wikip Internet.

## Instrucciones para agregar un PDF:

1. Coloca el archivo PDF en esta carpeta: `/public/wikip-assets/documents/`
2. Asegúrate de que el nombre del archivo coincida con el enlace en la tabla
3. El archivo actual debe llamarse: `FIBRATEL-PLN-MARZO-2025-001.pdf`

## Archivo actual:
- `FIBRATEL-PLN-MARZO-2025-001.txt` - Archivo de ejemplo (reemplazar por PDF)

## Para agregar más documentos:
1. Agrega el archivo PDF a esta carpeta
2. Actualiza la tabla en `src/components/PlansSection.jsx`
3. Agrega una nueva fila con:
   - Número de documento
   - Fecha de notificación  
   - Tipo de documento

## Estructura de la tabla:
La tabla se encuentra al final del componente PlansSection y muestra:
- Documento notificado No. (como enlace al PDF)
- Fecha de notificación
- Tipo de documento

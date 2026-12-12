# Estado de actualización — 10/12/2026

## Archivos de origen revisados

- `devcore-web.zip`: prototipo inicial de la página pública.
- `Devcore Solution S.A.C.zip`: versión ampliada con login, catálogo, compras, panel y emisión de boletas PDF.
- `Boleta_B001-000001.pdf`: referencia de formato de boleta para el servicio Ingeniería Cloud & DevOps por S/ 2,800.00.
- `Video Devcore.zip`: evidencia visual del funcionamiento del portal y de sus vistas de cliente y administrador.
- `Grupo 4 Herramientas.zip`: conversación del grupo, donde se solicita completar el repositorio y las imágenes para la exposición.
- `Avance_Proyecto1_herramientas_desarrollo.docx`: referencia para el nombre de la empresa, RUC, servicios y repositorio mostrado en las evidencias.

## Cambios incorporados en la carpeta actualizada

- Se consolidó la versión ampliada del portal como base, en lugar de conservar el prototipo inicial como entrega principal.
- Se renovó la página pública con presentación corporativa, misión, visión, valores, proceso de trabajo y formulario de consultas.
- Se añadieron imágenes locales: fotografía principal y seis ilustraciones SVG para los servicios.
- Se incorporó la bandeja administrativa de consultas, reportes y exportación CSV.
- Se mantuvieron el registro e inicio de sesión de clientes, el catálogo, el pedido, la compra simulada, el historial y la generación de boletas PDF.
- Se documentaron pruebas manuales, ruta de exposición y pasos seguros para publicar los cambios en Git.
- Se reforzó el manejo de errores de almacenamiento y la imagen de respaldo para servicios sin recurso gráfico.

## Validaciones realizadas

- Sintaxis JavaScript revisada con `node --check` para todos los archivos de `js/`.
- Archivos SVG comprobados como XML válido.
- Referencias locales de imágenes verificadas; el texto `assets/images/servicio.svg` se usa únicamente como ejemplo de ruta en el formulario, no como archivo cargado.
- Prueba de lógica en Node: inicialización de seis servicios, cuenta administrativa, registro e inicio de sesión, venta, correlativo B001-000001, cálculo de base imponible e IGV, descuento de cupos, registro y cambio de estado de consultas, escritura del importe en letras y migración de datos desde la clave local anterior `devcore2`.

La navegación integral con navegador debe repetirse en el equipo del grupo antes de la exposición. En este entorno, Chromium bloqueó la navegación local por una política de ejecución, por lo que no se declara una prueba E2E de interfaz completa.

## Límites que deben explicarse en la exposición

- Es una demostración frontend desarrollada con HTML, CSS y JavaScript.
- Los datos se almacenan en `localStorage` y la sesión en `sessionStorage` del navegador.
- No hay API de backend ni base de datos centralizada conectada.
- Yape, Plin, tarjeta y transferencia son opciones simuladas; no procesan pagos.
- La boleta PDF es una representación académica sin validez tributaria.
- La generación de PDF requiere conexión para cargar jsPDF desde CDN.

## Publicación remota

El paquete está preparado localmente, pero no se ha hecho `push` a GitHub. El informe muestra el repositorio `marybelleza57/DevCore-Solutions`; la persona que tenga permisos debe verificar el remoto y publicar la rama `feature/actualizacion-portal-imagenes` siguiendo `GUIA_REPOSITORIO.md`.

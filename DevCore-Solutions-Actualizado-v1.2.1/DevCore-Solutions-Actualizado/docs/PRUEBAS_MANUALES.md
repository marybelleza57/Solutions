# Pruebas manuales para la exposición

Ejecutar el portal desde Live Server o `python -m http.server 5500`. Utilizar únicamente datos ficticios.

| ID | Escenario | Pasos | Resultado esperado |
|---|---|---|---|
| P-01 | Página principal | Abrir `index.html` y recorrer las secciones | Se muestran empresa, servicios, proceso, contacto e imágenes locales |
| P-02 | Acceso administrativo | Ingresar `admin` / `admin` | Se abre el panel de administración |
| P-03 | Catálogo administrativo | Entrar a Servicios y editar un precio o cupo de prueba | El cambio se guarda y aparece en el catálogo |
| P-04 | Registro de cliente | Cerrar sesión, crear una cuenta con datos ficticios y DNI de 8 dígitos | La cuenta se registra y se inicia sesión |
| P-05 | Compra simulada | Elegir un servicio, agregarlo al pedido y confirmar | Se registra la venta, disminuyen los cupos y se intenta generar una boleta PDF |
| P-06 | Historial del cliente | Abrir Mis compras | Aparece la operación y el botón para descargar el PDF |
| P-07 | Consulta pública | Enviar el formulario de contacto | Se muestra confirmación y la consulta queda almacenada localmente |
| P-08 | Gestión de consultas | Ingresar como administrador y abrir Consultas | Se ve la consulta y se puede marcar como atendida |
| P-09 | Ventas y filtros | Buscar por cliente/servicio y filtrar por fecha | La tabla muestra solo las coincidencias |
| P-10 | Reportes | Abrir Reportes y exportar CSV | Se muestran indicadores y se descarga el archivo CSV |
| P-11 | Imágenes del catálogo | Revisar los seis servicios en portada, catálogo de cliente y tabla administrativa | Las ilustraciones locales cargan sin imágenes rotas |
| P-12 | Migración | Abrir una copia del proyecto que tenga datos guardados con la clave `devcore2` | Se conservan usuarios, servicios y ventas; se agregan imágenes de respaldo a servicios antiguos sin imagen |

## Consideraciones de la demostración

- La información se conserva en el almacenamiento local del navegador utilizado.
- Los pagos son simulados; no existe integración con Yape, Plin, bancos ni pasarelas.
- La boleta es una representación académica, no un comprobante tributario válido.
- La generación PDF utiliza jsPDF desde CDN y requiere conexión a internet.
- El sistema no implementa autorización ni cifrado de credenciales del lado de un servidor.

# Ruta breve para demostrar el sistema

Esta secuencia permite mostrar las funciones principales sin depender de datos reales.

## Preparación
1. Descomprime la carpeta del proyecto.
2. Ábrela en Visual Studio Code.
3. Inicia Live Server desde `index.html` o ejecuta `python -m http.server 5500`.
4. Abre el portal en el navegador.
5. Verifica que el navegador tenga conexión a internet para la librería jsPDF si se va a descargar una boleta.

## Demostración sugerida

### 1. Página pública
- Mostrar la presentación de DevCore Solutions.
- Recorrer las seis tarjetas de servicios y las imágenes locales.
- Explicar misión, visión, valores y etapas del proceso.
- Mostrar el formulario de consultas.

### 2. Recorrido del cliente
- Entrar a **Acceder al portal**.
- Seleccionar **Crear cuenta** y registrar datos ficticios.
- Iniciar sesión y mostrar el catálogo de servicios.
- Seleccionar **Ingeniería Cloud & DevOps**, cuyo precio referencial es S/ 2,800.
- Agregar el servicio al pedido y elegir Yape como medio simulado.
- Confirmar el pedido y mostrar la boleta PDF. En un total de S/ 2,800, el desglose esperado es una base de S/ 2,372.88 y un IGV de S/ 427.12.
- Entrar a **Mis compras** y mostrar el registro.

### 3. Recorrido del administrador
- Cerrar la sesión del cliente.
- Ingresar con `admin` / `admin`.
- Mostrar el resumen del panel.
- Abrir **Servicios** para enseñar la edición del catálogo y los cupos.
- Abrir **Ventas** para localizar la operación y descargar la boleta.
- Abrir **Reportes** para mostrar ingresos y exportación CSV.
- Abrir **Clientes** para mostrar la cuenta de prueba.
- Abrir **Consultas** y marcar como atendida una consulta enviada desde el formulario público.

## Mensaje técnico que conviene aclarar

La versión demostrativa funciona en el navegador y almacena los datos en `localStorage`. La compra y los medios de pago son simulados. No hay conexión a una pasarela de pago ni a una API o base de datos externa. La boleta PDF es una representación académica sin validez tributaria.

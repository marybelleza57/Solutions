# DevCore Solutions S.A.C. — Portal de servicios (demo académica)

**Curso:** Herramientas de Desarrollo — Universidad Tecnológica del Perú (UTP)  
**Empresa del caso:** DevCore Solutions S.A.C.  
**RUC del caso:** 20608945123  
**Versión del paquete:** 1.2.1

## 1. Descripción

Portal web demostrativo para presentar los servicios de DevCore Solutions S.A.C. y simular el recorrido de un cliente: registro, selección de servicios, pedido, generación de boleta PDF e historial de compras. Incluye un panel administrativo para administrar el catálogo, revisar ventas, atender consultas y consultar reportes.

La interfaz mantiene la identidad visual azul oscuro y naranja utilizada en los materiales del proyecto. Las imágenes principales se almacenan localmente dentro de `assets/images/`.

## 2. Funcionalidades incluidas

### Sitio público
- Presentación de la empresa, sus servicios, misión, visión y valores.
- Catálogo de seis servicios con imágenes locales.
- Descripción del proceso de trabajo.
- Formulario de consultas, con almacenamiento local para su revisión desde el panel.

### Portal del cliente
- Registro de cuenta con validación básica de DNI, correo y contraseña.
- Inicio y cierre de sesión.
- Catálogo con detalle de servicios, precios referenciales y cupos.
- Carrito de pedido y selección de medio de pago simulado.
- Descuento de cupos al registrar una compra.
- Emisión de boleta PDF con serie B001, detalle, base imponible, IGV e importe total.
- Historial de compras y descarga de comprobantes.

### Panel administrativo
- Indicadores de ventas, ingresos, servicios y consultas pendientes.
- Alta, edición y eliminación de servicios.
- Consulta de ventas, filtros por texto y fechas, y descarga CSV.
- Bandeja de consultas con opción de marcar como atendidas o reabrirlas.
- Reportes de ingresos por servicio y disponibilidad de cupos.
- Listado de clientes registrados.

## 3. Tecnologías y alcance real

- HTML5
- CSS3
- JavaScript (ES6)
- `localStorage` para persistir los datos de la demostración.
- `sessionStorage` para mantener la sesión del navegador.
- jsPDF 2.5.1 desde CDN para generar boletas PDF.

**Alcance:** esta versión es una demostración local de frontend. No contiene una API de backend conectada ni una base de datos PostgreSQL/MySQL/Laravel. Los registros, consultas, clientes, ventas y cupos se guardan en el navegador desde el que se ejecuta la demo. Los medios de pago son simulados y no generan cargos reales. Las credenciales no están protegidas como en un sistema de producción.

No debe utilizarse para transacciones reales ni para almacenar información personal real.

## 4. Cómo ejecutar

### Opción A: Visual Studio Code
1. Descomprime el proyecto.
2. Abre la carpeta `DevCore-Solutions-Actualizado` en Visual Studio Code.
3. Abre `index.html` con la extensión **Live Server**.
4. Ingresa al portal desde el botón **Acceder al portal**.

### Opción B: servidor local de Python
Desde la carpeta raíz del proyecto, ejecuta:

```bash
python -m http.server 5500
```

Luego abre `http://localhost:5500` en el navegador.

No se necesita `npm install` ni compilación.

## 5. Accesos de demostración

**Administrador**
- Usuario: `admin`
- Contraseña: `admin`

**Cliente**
- Selecciona **Crear cuenta** en la pantalla de acceso.
- Registra datos de prueba; el DNI debe contener ocho dígitos.

Se recomienda limpiar los datos de demostración antes de una nueva exposición desde las herramientas del navegador: Application / Storage / Local Storage y Session Storage.

## 6. Estructura del proyecto

```text
DevCore-Solutions-Actualizado/
├── index.html
├── login.html
├── panel.html
├── css/
│   └── styles.css
├── js/
│   ├── modelos.js
│   ├── almacen.js
│   ├── auth.js
│   ├── ui.js
│   ├── contacto.js
│   ├── login.js
│   ├── panel.js
│   └── boleta.js
├── assets/
│   └── images/
│       ├── hero-devcore.webp
│       ├── software-factory.svg
│       ├── cloud-devops.svg
│       ├── qa-modernizacion.svg
│       ├── licencias.svg
│       ├── soporte-tecnico.svg
│       └── desarrollo-web.svg
└── docs/
    ├── GUIA_REPOSITORIO.md
    ├── PRUEBAS_MANUALES.md
    ├── IMAGENES.md
    ├── RUTA_EXPOSICION.md
    └── ESTADO_ACTUALIZACION.md
```

## 7. Repositorio y flujo de trabajo Git

En las evidencias del informe del proyecto aparece el repositorio `marybelleza57/DevCore-Solutions`. La dirección que corresponde a ese nombre es:

`https://github.com/marybelleza57/DevCore-Solutions`

Antes de publicar, confirma con el administrador del grupo que ese siga siendo el repositorio remoto vigente y que tu cuenta tenga permisos de escritura. El paquete que se entrega no incluye la carpeta `.git` ni sustituye el historial remoto.

La estrategia documentada por el equipo contempla ramas de trabajo `feature/*`, una rama de integración `develop` y una rama estable. En algunas evidencias iniciales aparece `master`, mientras que en la estrategia posterior se utiliza `main`; por eso, verifica los nombres reales antes de ejecutar comandos:

```bash
git remote -v
git fetch origin
git branch -a
```

Si el repositorio usa `develop` y `main`, incorpora la actualización así:

```bash
git switch develop
git pull origin develop
git switch -c feature/actualizacion-portal-imagenes
# Copia el contenido de esta carpeta dentro del repositorio clonado,
# conservando la carpeta .git y cualquier archivo de otras áreas del equipo.
git status
git diff --stat
git add -A
git diff --cached --stat
git commit -m "feat: actualizar portal e imagenes de servicios"
git push -u origin feature/actualizacion-portal-imagenes
```

Después, crea un Pull Request hacia `develop`. Tras la revisión y las pruebas, integra `develop` en la rama estable (`main` o `master`, según el repositorio). No reemplaces la rama estable directamente.

Si `develop` no existe, coordina su creación con el administrador. Si el remoto usa `master` en lugar de `main`, utiliza el nombre existente; no renombres ramas sin acuerdo del equipo.

## 8. Antes de exponer

- Ejecutar el sitio desde un servidor local, no desde una vista previa de archivos comprimidos.
- Comprobar que se carguen las imágenes de `assets/images/`.
- Probar el acceso de administrador (`admin` / `admin`).
- Crear un cliente de prueba y completar una compra.
- Verificar que se genere la boleta PDF; para ello, el navegador necesita conexión al CDN de jsPDF.
- Confirmar que la venta aparezca en **Ventas**, **Reportes** y **Mis compras**.
- Enviar una consulta desde la página principal y revisar su registro en **Consultas**.
- No utilizar datos personales reales durante la exposición.

## 9. Documentación complementaria

- `docs/GUIA_REPOSITORIO.md`: sincronización y actualización del repositorio.
- `docs/PRUEBAS_MANUALES.md`: escenarios de verificación para la exposición.
- `docs/IMAGENES.md`: relación de imágenes y su ubicación en el sitio.\n- `docs/RUTA_EXPOSICION.md`: secuencia sugerida para demostrar el sistema.

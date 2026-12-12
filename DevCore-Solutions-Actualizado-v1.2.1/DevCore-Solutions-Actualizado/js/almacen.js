/* ALMACÉN: persistencia local para la demo. No sustituye una base de datos de producción. */
class Almacen {
  constructor() {
    this.k = "devcore3";
    this.d = this.cargar();
    this.guardar();
  }
  semilla() {
    return {
      usuarios: [
        { id: 1, nombre: "Administrador", usuario: "admin", correo: "admin@devcore.pe", clave: "admin", rol: "admin" }
      ],
      productos: [
        { id: 1, icono: "⌘", nombre: "Fábrica de Software a Medida", desc: "Aplicaciones web empresariales, plataformas SaaS y aplicaciones móviles.", precio: 3500, stock: 8, img: "assets/images/software-factory.svg", detalle: "Desarrollamos aplicaciones a medida desde el análisis de requerimientos hasta las pruebas y la entrega.", incluye: ["Análisis y diseño de arquitectura", "Desarrollo web, SaaS o móvil", "Pruebas y control de calidad", "Documentación y entrega"] },
        { id: 2, icono: "☁", nombre: "Ingeniería Cloud & DevOps", desc: "Arquitectura cloud, contenedores y automatización de pipelines CI/CD.", precio: 2800, stock: 6, img: "assets/images/cloud-devops.svg", detalle: "Diseñamos infraestructura cloud y automatizamos la integración y entrega de software.", incluye: ["Arquitectura en AWS o Azure", "Contenedores Docker y Kubernetes", "Pipelines CI/CD", "Monitoreo post-despliegue"] },
        { id: 3, icono: "✓", nombre: "Modernización y QA", desc: "Auditoría de código, refactorización y pruebas automatizadas.", precio: 2200, stock: 6, img: "assets/images/qa-modernizacion.svg", detalle: "Evaluamos y mejoramos sistemas existentes para elevar su estabilidad, mantenibilidad y calidad.", incluye: ["Auditoría de código fuente", "Refactorización de componentes", "Pruebas de regresión", "Informe de hallazgos"] },
        { id: 4, icono: "⌑", nombre: "Licencia de software", desc: "Licenciamiento de herramientas de desarrollo y colaboración.", precio: 250, stock: 20, img: "assets/images/licencias.svg", detalle: "Licencias de herramientas de desarrollo y colaboración, con orientación inicial para el equipo.", incluye: ["Activación de licencia", "Guía de instalación", "Orientación de uso"] },
        { id: 5, icono: "◉", nombre: "Soporte técnico (mensual)", desc: "Atención de incidencias y mantenimiento correctivo.", precio: 180, stock: 15, img: "assets/images/soporte-tecnico.svg", detalle: "Acompañamiento técnico para atender incidencias y mantener los sistemas operativos.", incluye: ["Atención de incidencias", "Mantenimiento correctivo", "Asistencia remota", "Reporte mensual"] },
        { id: 6, icono: "▣", nombre: "Desarrollo de página web", desc: "Sitio web corporativo adaptable a dispositivos móviles.", precio: 1200, stock: 5, img: "assets/images/desarrollo-web.svg", detalle: "Diseñamos un sitio web corporativo adaptable, organizado y preparado para publicarse.", incluye: ["Diseño responsivo", "Estructura de contenido", "Optimización básica", "Publicación y entrega"] }
      ],
      ventas: [],
      consultas: [],
      correlativo: 0
    };
  }
  cargar() {
    const defaults = this.semilla();
    let data = null;
    try { data = JSON.parse(localStorage.getItem(this.k)); } catch {}
    // Migración de los datos de la versión anterior entregada por el grupo.
    if (!data) {
      try { data = JSON.parse(localStorage.getItem("devcore2")); } catch {}
    }
    if (!data || typeof data !== "object") return defaults;
    data.usuarios = Array.isArray(data.usuarios) ? data.usuarios : defaults.usuarios;
    if (!data.usuarios.some(user => user.rol === "admin")) data.usuarios.unshift(defaults.usuarios[0]);
    data.productos = Array.isArray(data.productos) ? data.productos : defaults.productos;
    data.productos = data.productos
      .filter(product => product && typeof product === "object")
      .map(product => {
        const fallback = defaults.productos.find(item => Number(item.id) === Number(product.id));
        return {
          ...(fallback || {}),
          ...product,
          img: String(product.img || fallback?.img || "assets/images/software-factory.svg"),
          detalle: product.detalle || fallback?.detalle || product.desc || "Servicio tecnológico de DevCore Solutions.",
          incluye: Array.isArray(product.incluye) ? product.incluye : (fallback?.incluye || [])
        };
      });
    data.ventas = Array.isArray(data.ventas) ? data.ventas : [];
    data.consultas = Array.isArray(data.consultas) ? data.consultas : [];
    const maxNumber = data.ventas.reduce((max, sale) => Math.max(max, Number(sale.numero) || 0), 0);
    data.correlativo = Math.max(Number(data.correlativo) || 0, maxNumber);
    return data;
  }
  guardar() {
    try { localStorage.setItem(this.k, JSON.stringify(this.d)); return true; }
    catch { return false; }
  }
  get usuarios() { return this.d.usuarios.map(user => new Usuario(user)); }
  get productos() { return this.d.productos.map(product => new Producto(product)); }
  get ventas() { return this.d.ventas.map(sale => new Venta(sale)); }
  get consultas() { return [...this.d.consultas].sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || ""))); }
  registrarVenta(data) {
    if (!data.items?.length) throw new Error("Agrega al menos un servicio al pedido.");
    for (const item of data.items) {
      const product = this.d.productos.find(p => p.id === item.id);
      if (!product || !Number.isInteger(Number(item.cant)) || Number(item.cant) < 1) throw new Error("El detalle de la venta no es válido.");
      if (Number(product.stock) < Number(item.cant)) throw new Error(`Cupos insuficientes para: ${item.nombre}.`);
    }
    const previousStocks = data.items.map(item => {
      const product = this.d.productos.find(p => p.id === item.id);
      return { product, stock: Number(product.stock) };
    });
    const previousCorrelativo = this.d.correlativo;
    for (const item of data.items) {
      const product = this.d.productos.find(p => p.id === item.id);
      product.stock = Number(product.stock) - Number(item.cant);
    }
    const now = new Date();
    const z = value => String(value).padStart(2, "0");
    const sale = {
      ...data,
      id: Date.now(),
      serie: "B001",
      numero: ++this.d.correlativo,
      fecha: `${now.getFullYear()}-${z(now.getMonth() + 1)}-${z(now.getDate())}`,
      hora: `${z(now.getHours())}:${z(now.getMinutes())}`
    };
    this.d.ventas.push(sale);
    if (!this.guardar()) {
      this.d.ventas.pop();
      this.d.correlativo = previousCorrelativo;
      previousStocks.forEach(item => { item.product.stock = item.stock; });
      throw new Error("No se pudo guardar la venta en el navegador. Revisa el espacio disponible.");
    }
    return new Venta(sale);
  }
  registrarConsulta(data) {
    const nombre = String(data.nombre || "").trim();
    const correo = String(data.correo || "").trim();
    const mensaje = String(data.mensaje || "").trim();
    if (!nombre || !/^\S+@\S+\.\S+$/.test(correo) || mensaje.length < 10) {
      throw new Error("Completa el nombre, un correo válido y un mensaje de al menos 10 caracteres.");
    }
    const consulta = {
      id: Date.now(),
      nombre,
      correo,
      empresa: String(data.empresa || "").trim(),
      servicio: String(data.servicio || "Consulta general").trim(),
      mensaje,
      estado: "Pendiente",
      fecha: new Date().toISOString()
    };
    this.d.consultas.push(consulta);
    if (!this.guardar()) {
      this.d.consultas.pop();
      throw new Error("No se pudo guardar la consulta en el navegador.");
    }
    return consulta;
  }
  actualizarConsulta(id, estado) {
    const consulta = this.d.consultas.find(item => item.id === Number(id));
    if (!consulta) throw new Error("No se encontró la consulta seleccionada.");
    if (!["Pendiente", "Atendida"].includes(estado)) throw new Error("El estado indicado no es válido.");
    const previousState = consulta.estado;
    consulta.estado = estado;
    if (!this.guardar()) {
      consulta.estado = previousState;
      throw new Error("No se pudo actualizar la consulta en el navegador.");
    }
    return consulta;
  }
}

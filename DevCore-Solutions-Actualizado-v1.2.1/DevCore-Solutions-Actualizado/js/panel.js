/* PANEL: portal de clientes y administración de DevCore Solutions. */
class Panel {
  constructor() {
    this.a = new Almacen();
    this.auth = new Auth(this.a);
    this.s = this.auth.exigir();
    if (!this.s) return;
    this.admin = this.s.rol === "admin";
    this.cart = {};
    this.selectedProductId = this.a.productos[0]?.id;
    this.message = "";
    this.menu = this.admin
      ? [["inicio", "Inicio"], ["productos", "Servicios"], ["ventas", "Ventas"], ["consultas", "Consultas"], ["reportes", "Reportes"], ["clientes", "Clientes"]]
      : [["catalogo", "Servicios"], ["compras", "Mis compras"]];
    this.view = this.menu[0][0];
    document.getElementById("quien").textContent = `${this.s.nombre} · ${this.admin ? "Administrador" : "Cliente"}`;
    document.getElementById("salir").addEventListener("click", () => this.auth.salir());
    document.addEventListener("click", event => this.onClick(event));
    document.addEventListener("submit", event => {
      if (event.target.id === "fProd") {
        event.preventDefault();
        this.saveProduct();
      }
    });
    document.addEventListener("input", event => {
      if (event.target.dataset.filter === "sales") {
        const body = document.getElementById("tbVentas");
        if (body) body.innerHTML = this.rowsSales();
      }
      if (event.target.dataset.filter === "queries") {
        const body = document.getElementById("tbConsultas");
        if (body) body.innerHTML = this.rowsQueries();
      }
    });
    Pie.pintar();
    this.render();
  }
  render() {
    document.getElementById("menu").innerHTML = this.menu.map(([key, label]) =>
      `<button type="button" data-v="${key}" class="${key === this.view ? "activo" : ""}">${label}</button>`
    ).join("");
    document.getElementById("vista").innerHTML = this[`v_${this.view}`]();
  }
  onClick(event) {
    const button = event.target.closest("[data-a],[data-v]");
    if (!button) return;
    const { a, v, id, state } = button.dataset;
    const itemId = Number(id);
    if (v) {
      this.view = v;
      this.message = "";
      this.render();
      return;
    }
    this.message = "";
    if (a === "select-product") this.selectedProductId = itemId;
    if (a === "add" || a === "plus") {
      const product = this.a.productos.find(item => item.id === itemId);
      if (product && (this.cart[itemId] || 0) < product.stock) this.cart[itemId] = (this.cart[itemId] || 0) + 1;
      else this.message = "No hay más cupos disponibles para ese servicio.";
    }
    if (a === "minus") {
      this.cart[itemId] = (this.cart[itemId] || 0) - 1;
      if (this.cart[itemId] <= 0) delete this.cart[itemId];
    }
    if (a === "pay") return this.pay();
    if (a === "pdf") {
      const sale = this.a.ventas.find(item => item.id === itemId);
      if (sale) Boleta.pdf(sale);
      return;
    }
    if (a === "csv") return this.csv();
    if (a === "print") return window.print();
    if (a === "clear-product") {
      document.getElementById("fProd")?.reset();
      document.getElementById("pId").value = "";
      return;
    }
    if (a === "edit-product") {
      const product = this.a.productos.find(item => item.id === itemId);
      if (!product) return;
      const fields = { Id: product.id, Nombre: product.nombre, Desc: product.desc, Icono: product.icono, Img: product.img, Precio: product.precio, Stock: product.stock };
      Object.entries(fields).forEach(([key, value]) => {
        const field = document.getElementById(`p${key}`);
        if (field) field.value = value ?? "";
      });
      document.getElementById("fProd")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (a === "delete-product") {
      if (confirm("¿Eliminar este servicio del catálogo?")) {
        this.a.d.productos = this.a.d.productos.filter(item => item.id !== itemId);
        this.a.guardar();
      } else return;
    }
    if (a === "query-state") {
      try { this.a.actualizarConsulta(itemId, state || "Atendida"); }
      catch (error) { this.message = error.message; }
    }
    if (a === "query-detail") {
      this.expandedQueryId = this.expandedQueryId === itemId ? null : itemId;
    }
    this.render();
  }
  saveProduct() {
    const value = key => document.getElementById(`p${key}`).value.trim();
    const id = Number(value("Id"));
    const old = this.a.d.productos.find(item => item.id === id);
    const name = value("Nombre");
    const price = Number(value("Precio"));
    const stock = Number(value("Stock"));
    if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      this.message = "Revisa el nombre, el precio y los cupos ingresados.";
      this.render();
      return;
    }
    const previousProducts = this.a.d.productos.map(item => ({ ...item }));
    const product = {
      ...(old || {}),
      id: id || Date.now(),
      nombre: name,
      desc: value("Desc"),
      icono: value("Icono") || "◇",
      img: value("Img") || old?.img || "assets/images/software-factory.svg",
      precio: price,
      stock
    };
    this.a.d.productos = id
      ? this.a.d.productos.map(item => item.id === id ? product : item)
      : [...this.a.d.productos, product];
    if (!this.a.guardar()) {
      this.a.d.productos = previousProducts;
      this.message = "No se pudo guardar el servicio en el almacenamiento del navegador.";
      this.render();
      return;
    }
    this.message = "Servicio guardado correctamente.";
    this.render();
  }
  pay() {
    const items = Object.entries(this.cart).flatMap(([id, quantity]) => {
      const product = this.a.d.productos.find(item => item.id === Number(id));
      return product ? [{ id: product.id, nombre: product.nombre, cant: quantity, precio: Number(product.precio) }] : [];
    });
    if (!items.length) {
      this.message = "Tu pedido está vacío. Selecciona al menos un servicio.";
      this.render();
      return;
    }
    const user = this.a.d.usuarios.find(item => item.id === this.s.id);
    try {
      const sale = this.a.registrarVenta({
        clienteId: user.id,
        cliente: user.nombre,
        dni: user.dni || "",
        correo: user.correo || "",
        pago: document.getElementById("pago").value,
        items
      });
      this.cart = {};
      this.view = "compras";
      this.render();
      Boleta.pdf(sale);
    } catch (error) {
      this.message = error.message;
      this.render();
    }
  }
  pageHeading(title, subtitle, actions = "") {
    return `<div class="panel-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${actions}</div>`;
  }
  v_inicio() {
    const sales = this.a.ventas;
    const revenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const pending = this.a.consultas.filter(query => query.estado === "Pendiente").length;
    const lowStock = this.a.productos.filter(product => product.bajo);
    const recent = [...sales].reverse().slice(0, 5);
    return `${this.pageHeading("Panel de control", "Resumen de la actividad registrada en esta demostración.")}
      <div class="panel-kpis">
        <article class="panel-card panel-kpi"><span>Boletas emitidas</span><strong>${sales.length}</strong><small>Ventas registradas</small></article>
        <article class="panel-card panel-kpi"><span>Ingresos registrados</span><strong>${soles(revenue)}</strong><small>Importes con IGV incluido</small></article>
        <article class="panel-card panel-kpi"><span>Servicios activos</span><strong>${this.a.productos.length}</strong><small>Elementos del catálogo</small></article>
        <article class="panel-card panel-kpi"><span>Consultas pendientes</span><strong>${pending}</strong><small>Por revisar</small></article>
      </div>
      <div class="panel-grid">
        <section class="panel-card"><h3>Últimas ventas</h3>
          ${recent.length ? `<div class="panel-table-wrap"><table><thead><tr><th>Boleta</th><th>Fecha</th><th>Cliente</th><th>Total</th></tr></thead><tbody>${recent.map(sale => `<tr><td>${sale.numeroFmt}</td><td>${esc(sale.fecha)}</td><td>${esc(sale.cliente)}</td><td><b>${soles(sale.total)}</b></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state">Aún no se han registrado ventas. Puedes crear una cuenta de cliente y simular una compra.</div>`}
        </section>
        <section class="panel-card"><h3>Alertas de cupos</h3>
          ${lowStock.length ? `<ul>${lowStock.map(product => `<li>${esc(product.nombre)}: <b>${product.stock}</b> cupos</li>`).join("")}</ul>` : `<p class="muted">No hay servicios con cupos bajos.</p>`}
          <h3 style="margin-top:22px">Estado del sistema</h3>
          <p class="muted">Sesión: administrador · Almacenamiento: localStorage · Emisión de boletas: simulada.</p>
        </section>
      </div>`;
  }
  v_productos() {
    const products = this.a.productos;
    return `${this.pageHeading("Servicios y cupos", "Administra el catálogo, los precios referenciales y la disponibilidad.")}
      ${this.message ? `<p class="inline-message">${esc(this.message)}</p>` : ""}
      <form id="fProd" class="form-card">
        <input type="hidden" id="pId">
        <label>Nombre del servicio<input id="pNombre" required maxlength="100" placeholder="Nombre"></label>
        <label>Precio (S/)<input id="pPrecio" type="number" min="0.01" step="0.01" required></label>
        <label>Cupos disponibles<input id="pStock" type="number" min="0" step="1" required></label>
        <label>Descripción breve<input id="pDesc" maxlength="180" placeholder="Descripción"></label>
        <label>Icono / símbolo<input id="pIcono" maxlength="3" placeholder="◇"></label>
        <label>Ruta de imagen<input id="pImg" placeholder="assets/images/software-factory.svg"></label>
        <div class="form-buttons"><button class="btn" type="submit">Guardar servicio</button><button class="btn btn-quiet" type="button" data-a="clear-product">Limpiar</button></div>
      </form>
      <div class="panel-table-wrap"><table><thead><tr><th>Imagen</th><th>Servicio</th><th>Precio</th><th>Cupos</th><th>Acciones</th></tr></thead><tbody>
      ${products.map(product => `<tr><td><img class="table-thumb" src="${esc(product.img || "assets/images/software-factory.svg")}" alt=""></td><td><b>${esc(product.nombre)}</b><br><span class="muted">${esc(product.desc)}</span></td><td>${soles(product.precio)}</td><td>${product.stock}</td><td><div class="table-actions"><button class="btn btn-sm btn-secondary" type="button" data-a="edit-product" data-id="${product.id}">Editar</button><button class="btn btn-sm btn-danger" type="button" data-a="delete-product" data-id="${product.id}">Eliminar</button></div></td></tr>`).join("")}
      </tbody></table></div>`;
  }
  v_ventas() {
    return `${this.pageHeading("Ventas y boletas", "Consulta las operaciones simuladas y descarga los comprobantes PDF.", `<button class="btn btn-sm" type="button" data-a="csv">Exportar CSV</button>`)}
      <div class="filter-card">
        <label>Buscar cliente o servicio<input id="fq" data-filter="sales" type="search" placeholder="Nombre, boleta o servicio"></label>
        <label>Desde<input id="fd" data-filter="sales" type="date"></label>
        <label>Hasta<input id="fh" data-filter="sales" type="date"></label>
      </div>
      <div class="panel-table-wrap"><table><thead><tr><th>Boleta</th><th>Fecha</th><th>Cliente</th><th>Detalle</th><th>Total</th><th>Comprobante</th></tr></thead><tbody id="tbVentas">${this.rowsSales()}</tbody></table></div>`;
  }
  rowsSales() {
    const get = id => document.getElementById(id)?.value || "";
    const query = get("fq").toLowerCase();
    const from = get("fd");
    const to = get("fh");
    const sales = this.a.ventas.filter(sale => {
      const searchable = `${sale.numeroFmt} ${sale.cliente} ${(sale.items || []).map(item => item.nombre).join(" ")}`.toLowerCase();
      return searchable.includes(query) && (!from || sale.fecha >= from) && (!to || sale.fecha <= to);
    }).reverse();
    return sales.length ? sales.map(sale => `<tr><td><b>${sale.numeroFmt}</b></td><td>${esc(sale.fecha)}</td><td>${esc(sale.cliente)}</td><td>${esc((sale.items || []).map(item => `${item.cant} × ${item.nombre}`).join(", "))}</td><td><b>${soles(sale.total)}</b></td><td><button class="btn btn-sm btn-secondary" type="button" data-a="pdf" data-id="${sale.id}">Descargar PDF</button></td></tr>`).join("") : `<tr><td colspan="6" class="empty-state">No se encontraron ventas con esos filtros.</td></tr>`;
  }
  v_consultas() {
    return `${this.pageHeading("Consultas recibidas", "Revisa las solicitudes enviadas desde el formulario público.")}
      <div class="filter-card"><label>Buscar consulta<input id="fqConsulta" data-filter="queries" type="search" placeholder="Nombre, correo o servicio"></label></div>
      <div class="panel-table-wrap"><table><thead><tr><th>Fecha</th><th>Contacto</th><th>Servicio</th><th>Mensaje</th><th>Estado</th><th>Acción</th></tr></thead><tbody id="tbConsultas">${this.rowsQueries()}</tbody></table></div>`;
  }
  rowsQueries() {
    const query = (document.getElementById("fqConsulta")?.value || "").toLowerCase();
    const items = this.a.consultas.filter(item =>
      `${item.nombre} ${item.correo} ${item.empresa} ${item.servicio} ${item.mensaje}`.toLowerCase().includes(query)
    );
    if (!items.length) return `<tr><td colspan="6" class="empty-state">Todavía no hay consultas registradas.</td></tr>`;
    return items.map(item => {
      const date = new Date(item.fecha).toLocaleString("es-PE", { dateStyle: "short", timeStyle: "short" });
      const expanded = this.expandedQueryId === item.id;
      return `<tr>
        <td>${esc(date)}</td>
        <td><b>${esc(item.nombre)}</b><br><a class="muted" href="mailto:${esc(item.correo)}">${esc(item.correo)}</a>${item.empresa ? `<br><span class="muted">${esc(item.empresa)}</span>` : ""}</td>
        <td>${esc(item.servicio)}</td>
        <td>${expanded ? esc(item.mensaje) : `${esc(item.mensaje.slice(0, 75))}${item.mensaje.length > 75 ? "…" : ""}`}<br><button class="text-link" type="button" data-a="query-detail" data-id="${item.id}">${expanded ? "Ver menos" : "Ver mensaje"}</button></td>
        <td><span class="status-pill ${item.estado === "Atendida" ? "done" : ""}">${esc(item.estado)}</span></td>
        <td>${item.estado === "Pendiente" ? `<button class="btn btn-sm" type="button" data-a="query-state" data-id="${item.id}" data-state="Atendida">Marcar atendida</button>` : `<button class="btn btn-sm btn-quiet" type="button" data-a="query-state" data-id="${item.id}" data-state="Pendiente">Reabrir</button>`}</td>
      </tr>`;
    }).join("");
  }
  v_reportes() {
    const sales = this.a.ventas;
    const total = sales.reduce((sum, sale) => sum + sale.total, 0);
    const units = sales.reduce((sum, sale) => sum + (sale.items || []).reduce((n, item) => n + Number(item.cant), 0), 0);
    const byService = {};
    sales.forEach(sale => (sale.items || []).forEach(item => {
      byService[item.nombre] = (byService[item.nombre] || 0) + Number(item.cant) * Number(item.precio);
    }));
    const max = Math.max(1, ...Object.values(byService));
    const low = this.a.productos.filter(product => product.bajo);
    return `${this.pageHeading("Reportes", "Indicadores de ventas, servicios y disponibilidad.", `<button class="btn btn-sm" type="button" data-a="csv">Descargar CSV</button> <button class="btn btn-sm btn-secondary" type="button" data-a="print">Imprimir</button>`)}
      <div class="panel-kpis">
        <article class="panel-card panel-kpi"><span>Ingresos totales</span><strong>${soles(total)}</strong><small>Incluye IGV</small></article>
        <article class="panel-card panel-kpi"><span>Operaciones</span><strong>${sales.length}</strong><small>Boletas emitidas</small></article>
        <article class="panel-card panel-kpi"><span>Servicios vendidos</span><strong>${units}</strong><small>Unidades / cupos</small></article>
        <article class="panel-card panel-kpi"><span>Alertas de cupos</span><strong>${low.length}</strong><small>5 o menos disponibles</small></article>
      </div>
      <div class="panel-grid">
        <section class="panel-card"><h3>Ingresos por servicio</h3>
          ${Object.keys(byService).length ? Object.entries(byService).sort((a,b) => b[1]-a[1]).map(([name, amount]) => `<div class="bar-row"><span>${esc(name)}</span><div class="bar-track"><div class="bar-fill" style="width:${amount / max * 100}%"></div></div><b>${soles(amount)}</b></div>`).join("") : `<div class="empty-state">Aún no hay ventas para generar el gráfico.</div>`}
        </section>
        <section class="panel-card"><h3>Disponibilidad de servicios</h3>
          ${this.a.productos.map(product => `<div class="cart-line"><span>${esc(product.nombre)}</span><b>${product.stock} cupos</b></div>`).join("")}
          ${low.length ? `<p class="inline-message">Revisar disponibilidad: ${low.map(product => esc(product.nombre)).join(", ")}.</p>` : `<p class="muted">Todos los servicios superan el umbral de cupos bajos.</p>`}
        </section>
      </div>`;
  }
  v_clientes() {
    const customers = this.a.usuarios.filter(user => !user.esAdmin);
    return `${this.pageHeading("Clientes registrados", "Datos de las cuentas creadas en esta demostración.")}
      <div class="panel-table-wrap"><table><thead><tr><th>Nombre</th><th>DNI</th><th>Correo</th><th>Teléfono</th><th>Usuario</th></tr></thead><tbody>
      ${customers.length ? customers.map(user => `<tr><td>${esc(user.nombre)}</td><td>${esc(user.dni || "-")}</td><td>${esc(user.correo)}</td><td>${esc(user.telefono || "-")}</td><td>${esc(user.usuario)}</td></tr>`).join("") : `<tr><td colspan="5" class="empty-state">Todavía no hay clientes registrados.</td></tr>`}
      </tbody></table></div>`;
  }
  v_catalogo() {
    const products = this.a.productos;
    const selected = products.find(product => product.id === this.selectedProductId) || products[0];
    const ids = Object.keys(this.cart);
    const total = ids.reduce((sum, id) => {
      const product = products.find(item => item.id === Number(id));
      return sum + (product ? this.cart[id] * product.precio : 0);
    }, 0);
    return `${this.pageHeading("Contrata un servicio", "Selecciona un servicio, revisa el detalle y agrega cupos a tu pedido.")}
      ${this.message ? `<p class="inline-message">${esc(this.message)}</p>` : ""}
      <div class="catalog-layout">
        <section>
          <div class="catalog-options">${products.map(product => `<button class="catalog-option ${selected && selected.id === product.id ? "active" : ""}" type="button" data-a="select-product" data-id="${product.id}"><strong>${esc(product.nombre)}</strong><small>${soles(product.precio)} · ${product.stock} cupos</small></button>`).join("")}</div>
          ${selected ? `<article class="panel-card product-detail">${Ilustracion.html(selected)}<div class="product-detail-content"><span class="service-kicker">SERVICIO DEVCORE</span><h3>${esc(selected.nombre)}</h3><p>${esc(selected.detalle || selected.desc)}</p><b>Incluye:</b><ul>${(selected.incluye || []).map(item => `<li>${esc(item)}</li>`).join("")}</ul><div class="service-bottom"><div class="service-price">${soles(selected.precio)}<small>IGV incluido · precio referencial</small></div><button class="btn" type="button" data-a="add" data-id="${selected.id}" ${selected.agotado ? "disabled" : ""}>${selected.agotado ? "Sin cupos" : "Agregar al pedido"}</button></div></div></article>` : `<div class="empty-state">No hay servicios disponibles.</div>`}
        </section>
        <aside class="panel-card cart-card">
          <h3>Tu pedido</h3>
          ${ids.length ? ids.map(id => {
            const product = products.find(item => item.id === Number(id));
            return product ? `<div class="cart-line"><span>${esc(product.nombre)}<br><small>${soles(product.precio)} c/u</small></span><span class="cart-controls"><button class="btn btn-sm btn-quiet" type="button" data-a="minus" data-id="${id}" aria-label="Quitar uno">−</button><b>${this.cart[id]}</b><button class="btn btn-sm btn-quiet" type="button" data-a="plus" data-id="${id}" aria-label="Agregar uno">+</button></span></div>` : "";
          }).join("") : `<div class="empty-state">Todavía no agregaste servicios.</div>`}
          <div class="cart-total"><span>Total (IGV incluido)</span><span>${soles(total)}</span></div>
          <label>Forma de pago<select id="pago"><option>Yape</option><option>Plin</option><option>Tarjeta (simulada)</option><option>Transferencia (simulada)</option></select></label>
          <p class="muted">El pago es simulado. No se realiza ningún cargo real.</p>
          <button class="btn" type="button" data-a="pay" style="width:100%">Confirmar pedido y generar boleta</button>
        </aside>
      </div>`;
  }
  v_compras() {
    const sales = this.a.ventas.filter(sale => sale.clienteId === this.s.id).reverse();
    return `${this.pageHeading("Mis compras", "Consulta tus operaciones y descarga los comprobantes generados.")}
      <div class="panel-table-wrap"><table><thead><tr><th>Boleta</th><th>Fecha</th><th>Servicios</th><th>Total</th><th>Comprobante</th></tr></thead><tbody>
      ${sales.length ? sales.map(sale => `<tr><td><b>${sale.numeroFmt}</b></td><td>${esc(sale.fecha)}</td><td>${esc((sale.items || []).map(item => `${item.cant} × ${item.nombre}`).join(", "))}</td><td><b>${soles(sale.total)}</b></td><td><button class="btn btn-sm btn-secondary" type="button" data-a="pdf" data-id="${sale.id}">Descargar PDF</button></td></tr>`).join("") : `<tr><td colspan="5" class="empty-state">Todavía no tienes compras registradas. Revisa el catálogo de servicios.</td></tr>`}
      </tbody></table></div>`;
  }
  csv() {
    const sales = this.view === "ventas" ? this.filteredSales() : this.a.ventas;
    const cell = value => {
      let text = String(value ?? "");
      if (/^[=+\-@]/.test(text)) text = "'" + text;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const rows = [
      ["Boleta", "Fecha", "Cliente", "DNI", "Detalle", "Forma de pago", "Total (PEN)"],
      ...sales.map(sale => [
        sale.numeroFmt, sale.fecha, sale.cliente, sale.dni || "",
        (sale.items || []).map(item => `${item.cant} x ${item.nombre}`).join(" | "),
        sale.pago, sale.total.toFixed(2)
      ])
    ];
    const blob = new Blob(["\uFEFF" + rows.map(row => row.map(cell).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "devcore_reporte_ventas.csv";
    link.click();
    URL.revokeObjectURL(url);
  }
  filteredSales() {
    const query = (document.getElementById("fq")?.value || "").toLowerCase();
    const from = document.getElementById("fd")?.value || "";
    const to = document.getElementById("fh")?.value || "";
    return this.a.ventas.filter(sale => {
      const text = `${sale.numeroFmt} ${sale.cliente} ${(sale.items || []).map(item => item.nombre).join(" ")}`.toLowerCase();
      return text.includes(query) && (!from || sale.fecha >= from) && (!to || sale.fecha <= to);
    });
  }
}

/* UI: componentes visuales compartidos entre la página pública y el portal. */
class Pie {
  static pintar() {
    const target = document.getElementById("pie");
    if (!target) return;
    target.innerHTML = `
      <div class="footer-grid">
        <div><div class="footer-brand">Dev<span>Core</span> Solutions S.A.C.</div>
          <p>Consultoría tecnológica y fábrica de software orientada a soluciones escalables y de alto valor.</p>
        </div>
        <div><h4>Servicios</h4>
          <a href="index.html#servicios">Fábrica de software</a>
          <a href="index.html#servicios">Ingeniería Cloud &amp; DevOps</a>
          <a href="index.html#servicios">Modernización y QA</a>
        </div>
        <div><h4>Empresa</h4>
          <a href="index.html#nosotros">Misión, visión y valores</a>
          <a href="index.html#proceso">Proceso de trabajo</a>
          <a href="index.html#contacto">Consultas</a>
        </div>
        <div><h4>Contacto</h4>
          <p>R.U.C.: 20608945123</p>
          <p>Lima, Perú</p>
          <a href="mailto:contacto@devcore.pe">contacto@devcore.pe</a>
        </div>
      </div>
      <div class="footer-legal">© ${new Date().getFullYear()} DevCore Solutions S.A.C. · Proyecto académico UTP · Curso: Herramientas de Desarrollo.<br>El portal utiliza datos locales y pagos simulados; no representa un sistema transaccional de producción.</div>`;
  }
}
class Ilustracion {
  static html(product, extraClass = "") {
    const src = product.img || "assets/images/software-factory.svg";
    return `<img class="${extraClass}" src="${esc(src)}" alt="${esc(product.nombre)}" loading="lazy">`;
  }
}
class Catalogo {
  static pintar(almacen) {
    const target = document.getElementById("catalogo");
    if (!target) return;
    target.innerHTML = almacen.productos.map(product => `
      <article class="service-card">
        ${Ilustracion.html(product, "service-image")}
        <div class="service-content">
          <span class="service-kicker">Servicio DevCore</span>
          <h3>${esc(product.nombre)}</h3>
          <p>${esc(product.desc)}</p>
          <div class="service-bottom">
            <div class="service-price">${soles(product.precio)}<small>Precio referencial · IGV incluido</small></div>
            <a class="btn btn-sm" href="login.html">Ver servicio <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>`).join("");
  }
}

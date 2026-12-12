/* CONTACTO: registra consultas de la página pública en el almacenamiento local de la demo. */
(() => {
  const form = document.getElementById("fContacto");
  if (!form) return;
  const status = document.getElementById("cEstado");
  form.addEventListener("submit", event => {
    event.preventDefault();
    status.classList.remove("error");
    status.textContent = "";
    const value = id => document.getElementById(id).value.trim();
    try {
      const store = new Almacen();
      store.registrarConsulta({
        nombre: value("cNombre"),
        correo: value("cCorreo"),
        empresa: value("cEmpresa"),
        servicio: document.getElementById("cServicio").value,
        mensaje: value("cMensaje")
      });
      form.reset();
      status.textContent = "Consulta registrada en esta demostración. El administrador podrá revisarla desde el panel.";
    } catch (error) {
      status.classList.add("error");
      status.textContent = error.message;
    }
  });
})();

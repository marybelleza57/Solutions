/* LOGIN: inicio de sesión y registro de clientes. */
class LoginPage {
  constructor() {
    this.store = new Almacen();
    this.auth = new Auth(this.store);
    if (this.auth.actual) { location.replace("panel.html"); return; }
    const $ = id => document.getElementById(id);
    $("tL").addEventListener("click", () => this.tab(true));
    $("tR").addEventListener("click", () => this.tab(false));
    $("fL").addEventListener("submit", event => {
      event.preventDefault();
      $("eL").textContent = "";
      try {
        this.auth.login($("lu").value, $("lp").value);
        location.href = "panel.html";
      } catch (error) { $("eL").textContent = error.message; }
    });
    $("fR").addEventListener("submit", event => {
      event.preventDefault();
      $("eR").textContent = "";
      try {
        if ($("rc").value !== $("rc2").value) throw new Error("Las contraseñas no coinciden.");
        const user = this.auth.registrar({
          nombre: $("rn").value,
          dni: $("rd").value,
          telefono: $("rt").value,
          correo: $("rm").value,
          usuario: $("ru").value,
          clave: $("rc").value
        });
        this.auth.login(user.usuario, $("rc").value);
        location.href = "panel.html";
      } catch (error) { $("eR").textContent = error.message; }
    });
  }
  tab(showLogin) {
    document.getElementById("fL").hidden = !showLogin;
    document.getElementById("fR").hidden = showLogin;
    document.getElementById("tL").classList.toggle("activo", showLogin);
    document.getElementById("tR").classList.toggle("activo", !showLogin);
  }
}
new LoginPage();

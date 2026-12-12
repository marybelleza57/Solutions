/* AUTH: control de acceso demostrativo. Las credenciales se almacenan localmente; no usar en producción. */
class Auth {
  constructor(almacen) { this.a = almacen; }
  get actual() {
    try { return JSON.parse(sessionStorage.getItem("dc_sesion")); }
    catch { return null; }
  }
  login(identifier, password) {
    const query = String(identifier || "").trim().toLowerCase();
    const user = this.a.usuarios.find(item =>
      String(item.usuario || "").toLowerCase() === query ||
      String(item.correo || "").toLowerCase() === query
    );
    if (!user || user.clave !== password) throw new Error("Usuario o contraseña incorrectos.");
    sessionStorage.setItem("dc_sesion", JSON.stringify({
      id: user.id, usuario: user.usuario, nombre: user.nombre, rol: user.rol
    }));
    return user;
  }
  registrar(data) {
    const users = this.a.d.usuarios;
    const nombre = String(data.nombre || "").trim();
    const dni = String(data.dni || "").trim();
    const correo = String(data.correo || "").trim().toLowerCase();
    const telefono = String(data.telefono || "").trim();
    const usuario = String(data.usuario || "").trim();
    const clave = String(data.clave || "");
    if (!nombre || !usuario) throw new Error("Completa el nombre y el usuario.");
    if (!/^\d{8}$/.test(dni)) throw new Error("El DNI debe contener exactamente 8 dígitos.");
    if (!/^\S+@\S+\.\S+$/.test(correo)) throw new Error("Ingresa un correo electrónico válido.");
    if (clave.length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres.");
    if (users.some(user => String(user.usuario).toLowerCase() === usuario.toLowerCase())) throw new Error("Ese usuario ya está registrado.");
    if (users.some(user => String(user.correo).toLowerCase() === correo)) throw new Error("Ese correo ya está registrado.");
    const newUser = new Usuario({ nombre, dni, telefono, correo, usuario, clave, rol: "cliente" });
    users.push(newUser);
    if (!this.a.guardar()) {
      users.pop();
      throw new Error("No se pudo guardar el registro en este navegador.");
    }
    return newUser;
  }
  salir() {
    sessionStorage.removeItem("dc_sesion");
    location.href = "login.html";
  }
  exigir() {
    const session = this.actual;
    if (!session) location.replace("login.html");
    return session;
  }
}

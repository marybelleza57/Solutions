/* MODELOS: entidades principales del sistema de demostración. */
class Usuario {
  constructor(data = {}) {
    Object.assign(this, { id: Date.now(), rol: "cliente", telefono: "" }, data);
  }
  get esAdmin() { return this.rol === "admin"; }
}
class Producto {
  constructor(data = {}) {
    Object.assign(this, { id: Date.now(), desc: "", icono: "◇", stock: 0, img: "" }, data);
  }
  get agotado() { return Number(this.stock) <= 0; }
  get bajo() { return Number(this.stock) <= 5; }
}
class Venta {
  constructor(data = {}) { Object.assign(this, data); }
  get total() { return (this.items || []).reduce((sum, item) => sum + Number(item.cant) * Number(item.precio), 0); }
  get base() { return this.total / 1.18; }
  get igv() { return this.total - this.base; }
  get numeroFmt() { return `${this.serie || "B001"}-${String(this.numero || 0).padStart(6, "0")}`; }
}
const soles = value => "S/ " + Number(value || 0).toFixed(2);
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);

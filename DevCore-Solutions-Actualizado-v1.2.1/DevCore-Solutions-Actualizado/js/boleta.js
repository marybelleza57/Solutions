/* BOLETA: genera la Boleta de Venta Electrónica en PDF (requiere jsPDF) */
class Boleta {
  static letras(n) {
    const U = ["", "UNO", "DOS", "TRES", "CUATRO", "CINCO", "SEIS", "SIETE", "OCHO", "NUEVE", "DIEZ", "ONCE", "DOCE", "TRECE", "CATORCE", "QUINCE", "DIECISEIS", "DIECISIETE", "DIECIOCHO", "DIECINUEVE", "VEINTE", "VEINTIUNO", "VEINTIDOS", "VEINTITRES", "VEINTICUATRO", "VEINTICINCO", "VEINTISEIS", "VEINTISIETE", "VEINTIOCHO", "VEINTINUEVE"],
      D = ["", "", "", "TREINTA", "CUARENTA", "CINCUENTA", "SESENTA", "SETENTA", "OCHENTA", "NOVENTA"],
      C = ["", "CIENTO", "DOSCIENTOS", "TRESCIENTOS", "CUATROCIENTOS", "QUINIENTOS", "SEISCIENTOS", "SETECIENTOS", "OCHOCIENTOS", "NOVECIENTOS"];
    const m = x => { if (x === 100) return "CIEN"; const y = x % 100; let r = C[Math.floor(x / 100)];
      r += y < 30 ? " " + U[y] : " " + D[Math.floor(y / 10)] + (y % 10 ? " Y " + U[y % 10] : ""); return r.trim(); };
    const e = Math.floor(n), c = Math.round((n - e) * 100), mi = Math.floor(e / 1000), r = e % 1000;
    const t = e === 0 ? "CERO" : (mi ? (mi === 1 ? "MIL" : m(mi) + " MIL") + " " : "") + (r ? m(r) : "");
    return `${t.trim()} CON ${String(c).padStart(2, "0")}/100 SOLES`;
  }
  static pdf(v) {
    if (!window.jspdf) { alert("No se pudo cargar jsPDF. Verifica tu conexión a internet."); return; }
    const d = new window.jspdf.jsPDF({ unit: "mm", format: "a4" }), A = [15, 33, 64], N = [232, 137, 43], t = (s, x, y, o) => d.text(String(s), x, y, o);
    // Cabecera
    d.setFillColor(...A); d.rect(0, 0, 210, 8, "F"); d.setFillColor(...N); d.rect(0, 8, 210, 1.5, "F");
    d.setFont("helvetica", "bold"); d.setFontSize(22); d.setTextColor(...A); t("DEVCORE", 15, 26); d.setTextColor(...N); t("SOLUTIONS", 54, 26);
    d.setFont("helvetica", "normal"); d.setFontSize(8.5); d.setTextColor(90);
    t("DevCore Solutions S.A.C.", 15, 33); t("Consultoría y fábrica de software (CIIU 6201)", 15, 37.5); t("Lima, Perú  |  contacto@devcore.pe", 15, 42);
    // Recuadro RUC / tipo de comprobante / número
    d.setDrawColor(...A); d.setLineWidth(.7); d.roundedRect(122, 14, 73, 33, 2, 2);
    d.setFont("helvetica", "bold"); d.setFontSize(12); d.setTextColor(...A); t("R.U.C. 20608945123", 158.5, 23, { align: "center" });
    d.setFillColor(...A); d.rect(122, 27, 73, 9, "F"); d.setFontSize(9.5); d.setTextColor(255); t("BOLETA DE VENTA ELECTRÓNICA", 158.5, 33, { align: "center" });
    d.setFontSize(13); d.setTextColor(...A); t(v.numeroFmt, 158.5, 43, { align: "center" });
    // Datos del cliente
    d.setDrawColor(200); d.setLineWidth(.3); d.roundedRect(15, 54, 180, 32, 2, 2); d.setFontSize(9);
    const k = (x, y, a, b) => { d.setFont("helvetica", "bold"); d.setTextColor(...A); t(a, x, y); d.setFont("helvetica", "normal"); d.setTextColor(40); t(b, x + 30, y); };
    k(19, 61, "Señor(es):", v.cliente.slice(0, 34)); k(19, 68, "DNI:", v.dni || "-"); k(19, 75, "Correo:", (v.correo || "-").slice(0, 34)); k(19, 82, "Moneda:", "SOLES (PEN)");
    k(112, 61, "Fecha de emisión:", v.fecha); k(112, 68, "Hora:", v.hora); k(112, 75, "Forma de pago:", v.pago); k(112, 82, "Condición:", "Contado");
    // Detalle
    d.setFillColor(...A); d.rect(15, 92, 180, 8, "F"); d.setTextColor(255); d.setFont("helvetica", "bold"); d.setFontSize(9);
    t("CANT.", 18, 97.3); t("DESCRIPCIÓN", 36, 97.3); t("P. UNIT.", 160, 97.3, { align: "right" }); t("IMPORTE", 192, 97.3, { align: "right" });
    let y = 100; d.setFont("helvetica", "normal");
    v.items.forEach((i, n) => {
      if (n % 2) { d.setFillColor(243, 246, 250); d.rect(15, y, 180, 8, "F"); }
      d.setTextColor(40); t(i.cant, 18, y + 5.3); t(i.nombre, 36, y + 5.3); t(soles(i.precio), 160, y + 5.3, { align: "right" }); t(soles(i.cant * i.precio), 192, y + 5.3, { align: "right" }); y += 8;
    });
    d.setDrawColor(...A); d.setLineWidth(.4); d.line(15, y, 195, y);
    // Totales
    y += 8; d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.setTextColor(...A);
    d.text(d.splitTextToSize("SON: " + Boleta.letras(v.total), 100), 15, y + 4);
    const r = (a, b, yy) => { d.setFont("helvetica", "normal"); d.setTextColor(60); d.setFontSize(9); t(a, 128, yy); t(b, 192, yy, { align: "right" }); };
    r("Op. gravada", soles(v.base), y + 4); r("IGV (18%)", soles(v.igv), y + 11);
    d.setFillColor(...N); d.rect(125, y + 15, 70, 9, "F"); d.setFont("helvetica", "bold"); d.setFontSize(10.5); d.setTextColor(...A); t("IMPORTE TOTAL", 128, y + 21); t(soles(v.total), 192, y + 21, { align: "right" });
    // Notas y pie
    y += 34; d.setDrawColor(200); d.setLineWidth(.3); d.roundedRect(15, y, 180, 16, 2, 2); d.setFont("helvetica", "normal"); d.setFontSize(8); d.setTextColor(90);
    d.text(d.splitTextToSize(`Forma de pago: ${v.pago}. Los servicios contratados se coordinarán con el cliente mediante el correo registrado. Para consultas escriba a contacto@devcore.pe indicando el número de boleta.`, 170), 19, y + 6);
    d.setFont("helvetica", "bold"); d.setFontSize(10); d.setTextColor(...A); t("¡Gracias por confiar en DevCore Solutions!", 105, y + 26, { align: "center" });
    d.setFillColor(...A); d.rect(0, 285, 210, 12, "F"); d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(255);
    t("Representación impresa de la Boleta de Venta Electrónica | Proyecto académico UTP - sin validez tributaria", 105, 292, { align: "center" });
    d.save(`Boleta_${v.numeroFmt}.pdf`);
  }
}

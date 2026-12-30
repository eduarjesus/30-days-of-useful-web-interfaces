const preciosEnCentavos = new Map([["250", 600], ["500", 1100]]);
const dolares = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
const opciones = document.querySelector("fieldset");
const precio = document.querySelector("#precio");
const bolsa = document.querySelector("#bag-size");

function actualizarPrecio() {
  const peso = opciones.querySelector('input[name="peso"]:checked').value;
  precio.value = dolares.format(preciosEnCentavos.get(peso) / 100);
  bolsa.textContent = peso + " g";
}

// El grupo nativo activa el mismo evento con ratón, tacto o flechas.
opciones.addEventListener("change", actualizarPrecio);
window.addEventListener("pageshow", actualizarPrecio);
actualizarPrecio();

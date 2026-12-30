# W01 · Probar la ficha de café

[Versión inicial](../starter/index.html) · [Solución interactiva](../solution/index.html) · [Código](../solution/app.js)

En el navegador abre la solución y cambia el peso de la bolsa. Al elegir un tamaño se actualizan tanto la ilustración como el precio. Los datos son ficticios.

| Acción | Etiqueta | Precio |
| --- | --- | ---: |
| Abrir la página | 250 g | $6.00 |
| Flecha derecha desde 250 g | 500 g | $11.00 |
| Flecha izquierda desde 500 g | 250 g | $6.00 |
| Clic sobre 500 g | 500 g | $11.00 |

**Comprobación del 29 de diciembre de 2026** · Repetí la prueba en una copia independiente y revisé la vista de 375 px. La prueba automática mostró «OK · 250 → 500 → 250 g · $6.00 → $11.00 → $6.00 · sin recarga». Consulta [los pasos de reproducción](../tests/Acceptance.md).

**Para practicar** · Calcula cuánto cuestan dos bolsas pequeñas y compara con una grande. El precio de la bolsa de 500 g se obtiene de su propia tarifa.

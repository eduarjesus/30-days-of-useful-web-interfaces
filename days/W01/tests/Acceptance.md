# W01 · Selector de porciones de café

Estado: Verificado

- [x] Elige 250 g o 500 g y muestra el precio correcto sin recargar la página. Activa ambas opciones con teclado.
- [x] Vuelve de 500 a 250 g y verifica que el precio vuelva a $6.
- [x] Reproduje el resultado desde una copia limpia y guardé la evidencia.

Comando o pasos: desde W01 ejecuta `python3 -m http.server 8001 --bind 127.0.0.1` y abre [la prueba](http://127.0.0.1:8001/tests/browser.html). Repite con las flechas en [la solución](http://127.0.0.1:8001/solution/).

Resultado observado: 250 g → 500 g → 250 g actualiza la etiqueta y el precio de $6.00 a $11.00 y de vuelta a $6.00. Sin recarga ni desbordamiento a 375 px.

Limitación o siguiente mejora: las dos tarifas son ficticias y están definidas localmente. Un tercer tamaño requiere una tarifa y su prueba.

[Registro](../demo/README.md) · [Volver al manual](../Manual/README.md)

# W01 · Selector de porciones de café

**Objetivo** · Elige 250 g o 500 g y muestra el precio correcto sin recargar la página. Activa ambas opciones con teclado.

## Paso a paso

1. Abre [el ejemplo de café](../starter/index.html) en el navegador y selecciona 500 g. Si quieres resolverlo por tu cuenta, duplica starter/ en una carpeta de práctica. Conserva la [solución](../solution/index.html) para comparar después.
2. Escribe tu predicción antes de ejecutar el caso principal.
3. Relaciona 250 g con 600 centavos y 500 g con 1100. Escucha el cambio del grupo de radios y actualiza el elemento de salida.
4. Conecta los eventos en tu copia y prueba con ratón y teclado. Comprueba la vista en una pantalla estrecha.
5. Vuelve de 500 a 250 g y verifica que el precio vuelva a $6.
6. Registra el resultado en [la ficha de pruebas](../tests/Acceptance.md). Guarda una captura, una salida o una explicación reproducible en demo/.

**Comprobación** · En solution/index.html prueba 250 g → 500 g → 250 g. Verifica $6 → $11 → $6, sin recarga. Usa Tab y las flechas para repetirlo.

[Enunciado](../README.md) · [Índice](../../../README.md)

## Qué cambia en la solución

El navegador se encarga de las flechas y la selección porque los dos controles de radio comparten el nombre `peso`. El evento `change` del grupo activa una sola función. Esa función lee el peso elegido, consulta el precio en centavos y actualiza el texto de la bolsa y el importe. Ambos datos dependen de una sola elección.

[Revisar el JavaScript](../solution/app.js) · [Resultados y prueba automática](../tests/Acceptance.md)

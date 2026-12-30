# W01 · Coffee size picker

Change the price of a fictional bag of coffee from Chiriquí with a mouse or keyboard. The package label and the USD price share one selected value.

[Starter](starter/index.html) · [Solution](solution/index.html) · [Guía en español](Manual/README.md) · [Demo notes](demo/README.md) · [Series](../../README.md)

## Try it

Open either HTML file directly in a browser. The starter deliberately leaves the price unchanged. In the solution, press Tab to enter the radio group, then use the arrow keys. A 250 g bag costs $6.00, a 500 g bag costs $11.00 and returning to 250 g restores $6.00.

The [script](solution/app.js) stores cents as integers. It formats USD on display and updates a live output when the native radio selection changes. These are sample prices for two fixed sizes.

## Repeat the test

From W01 run `python3 -m http.server 8001 --bind 127.0.0.1` and open [the browser test](http://127.0.0.1:8001/tests/browser.html). The page checks the radio state, price, bag label and horizontal fit in a narrow frame. It reports a failure if the frame reloads. Stop with Ctrl+C.

[Acceptance record](tests/Acceptance.md) · [Test source](tests/browser.html)

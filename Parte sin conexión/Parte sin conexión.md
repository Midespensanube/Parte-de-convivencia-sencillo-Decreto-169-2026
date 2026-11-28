---
tipo: docencia
etiquetas: [convivencia, decreto 169/2026, github, aplicación web]
actualizado: 2026-11-28
---

# Parte sin conexión

Aplicación web sencilla para que el profesorado redacte un parte de convivencia en pocos minutos, con menús desplegables, según el [[Decreto 169/2026]] de convivencia escolar de Canarias. El parte impreso ocupa una página (dos como máximo).

## Qué hace

- Una sola plantilla con desplegables: datos, gravedad (pestañas Leve, Grave, Muy grave), conducta del Decreto con su texto literal, hecho observado, actuación inmediata, atenuante y agravante (art. 41), audiencia (art. 40.9) y una o dos medidas.
- Indica cuántas páginas ocupa el parte y avisa si la conducta es grave o muy grave (comunicar a la dirección el mismo día, art. 40.3).
- Botón «Cuadro resumen» con las conductas, medidas, quién decide y plazos de cada gravedad (a partir del cuadro orientativo de Armando).
- Imprimir o guardar en PDF y descargar para Word.
- Se instala en el móvil y funciona sin conexión. No guarda ni envía datos del parte.

## Dónde está publicada

- Repositorio: https://github.com/Midespensanube/Parte-de-convivencia-sencillo-Decreto-169-2026
- Dirección para el profesorado: https://midespensanube.github.io/Parte-de-convivencia-sencillo-Decreto-169-2026/ (GitHub Pages, rama `main`, carpeta raíz).
- No es Apps Script: no usa hoja de cálculo ni Google Sites.

## Archivos (8)

`index.html` (la aplicación), `README.md`, `manifest.webmanifest` y `sw.js` (instalación y uso sin conexión), `icono-180.png`, `icono-192.png`, `icono-512.png` e `icono-maskable-512.png`.

## Cómo actualizarla

1. Abrir https://github.com/Midespensanube/Parte-de-convivencia-sencillo-Decreto-169-2026/upload
2. Arrastrar los archivos nuevos (los que tengan el mismo nombre sustituyen a los antiguos).
3. Escribir qué cambia y pulsar «Commit changes». La web se actualiza en uno o dos minutos; en los móviles, la próxima vez que se abra con conexión.

## Autoría y licencia

Versión simplificada a partir de la aplicación de gestión de la convivencia de un compañero (Hadrianus Muratellensis, repositorio luscitiosus/Convivencia). Licencia CC BY-NC-SA 4.0: citar al autor original, sin fines comerciales y con la misma licencia.

## Versiones

- **2026-11-28 · versión sin conexión:** instalación en el móvil, uso sin conexión e icono propio.
- **2026-11-28 · cuadro resumen:** botón «Cuadro resumen».
- **2026-11-28 · primera versión.**

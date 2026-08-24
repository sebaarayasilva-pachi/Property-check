# Hotfix captura: solo cámara embebida

Este parche agrega los assets de `captura.html` al repositorio y aplica un hotfix para evitar cierres al saltar a la app de cámara externa en Android.

## Cambios aplicados

- `public/captura.html`
- `public/manifest-capture.json`
- `public/sw-capture.js`
- `public/assets/captura-B3DM1OgE.js` (parchado)
- `public/assets/captura-DKThMrnJ.css`
- `public/assets/pcConstants-DIJGG54z.js`
- `public/assets/parseSlotCaptureMeta-DPa0s-_q.js`

## Parche en `captura-B3DM1OgE.js`

1. Se eliminó `capture="environment"` del `input[type=file]`.
2. Se deshabilitó el botón `Elegir archivo` y se reemplazó por `Solo cámara embebida`.
3. Se actualizó el mensaje de error para orientar a permisos de cámara del navegador.

## Objetivo

Forzar el flujo de captura con `getUserMedia` (cámara embebida) para evitar cierres al abrir la cámara externa del sistema en móviles Android.

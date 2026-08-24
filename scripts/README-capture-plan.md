# Capture plan scripts

Scripts para convertir el plan operativo de inspección al formato que consume `captura.html` y opcionalmente subir un token de captura a Firestore.

## 1) Transformar plan a slots compatibles

```bash
node scripts/transform-inspection-plan-to-capture.js \
  scripts/examples/inspection-plan.sample.json \
  /tmp/capture-token-payload.json
```

Salida: JSON con `slots[]` en formato compatible con la PWA de captura.

### Mapeo de tipos aplicado

- `foto` -> `foto`
- `pregunta` -> `pregunta`
- `pregunta_foto` -> `pregunta_foto`
- `prueba` -> `pregunta`
- `prueba_foto` -> `pregunta_foto`

## 2) Subir token de captura a Firestore

```bash
node scripts/upload-capture-token.js \
  /tmp/capture-token-payload.json \
  <inspectionId> \
  7
```

Variables de entorno requeridas:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Si el upload funciona, el script imprime JSON con `captureUrl`.

Nota: el script intenta autenticación anónima en Firebase antes de escribir el token, porque algunos proyectos permiten escritura sólo para usuarios autenticados.

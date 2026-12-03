# Taller: Feriados de Chile - Backend

Integrante: Marco Antonio Canquil Concha.
Rol USM: 201849518-2. Correo: mcanquil@usm.cl.

BFF con NestJS, TypeScript y Axios. Consulta la [API de feriados de Boostr](https://api.boostr.cl/holidays.json), adapta los datos y calcula los días restantes usando la fecha de Chile.

## Ejecutar

Se usa Node.js 24 con npm. Desde la carpeta `back`:

```sh
npm ci
npm run start:dev
```

Consultar [GET /api/feriados](http://localhost:3000/api/feriados).
El backend usa el puerto 3000 por defecto y permite consultas desde `http://localhost:3001`.

En otra terminal, desde la carpeta `front`, ejecutar `npm ci` y `npm run dev`.
Abrir `http://localhost:3001`. Las rutas son `/` (Inicio) y `/implementacion` (Feriados).

## Fallback

Si la API falla, supera los 5 segundos de espera o entrega registros inválidos, responde HTTP 200 con:

```json
{
  "datos": [],
  "degradado": true,
  "mensaje": "No fue posible consultar los feriados."
}
```

## Pruebas

```sh
npm test -- --runInBand
npm run test:e2e -- --runInBand
```

Las pruebas simulan la API externa y comprueban las transformaciones y el fallback.

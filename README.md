# Auto Rent — Frontend

Aplicación web de alquiler de autos: buscar autos por ciudad y fechas libres, ver el detalle, reservar y consultar el historial. Las personas administradoras ven todas las reservas y gestionan la flota.

**[Demo en línea](https://front-end-autos-abc123.vercel.app)** · [Backend (API en Flask)](https://github.com/ErikaHolzm/backend-autos)

## Probar la demo

Podés crear una cuenta propia o entrar con estos usuarios de prueba:

| Rol | Email | Contraseña |
| --- | --- | --- |
| Cliente | `cliente.demo@example.com` | `ClienteDemo-2026` |
| Administrador | `admin.demo@example.com` | `AdminDemo-2026` |

Los datos de la demo son de prueba y cualquiera puede modificarlos.

## Tecnologías

- **Frontend:** React, React Router, Context API, Axios y CSS responsive.
- **Backend:** Python con Flask, JWT y control de acceso por roles ([repositorio](https://github.com/ErikaHolzm/backend-autos)).
- **Base de datos:** MySQL (en la demo, TiDB Cloud, compatible con MySQL).
- **Publicación:** Vercel (frontend y backend).

## Cómo correrlo en tu computadora

```bash
npm install
npm start          # http://localhost:3000
```

Por defecto usa el backend local en `http://localhost:5000`. Para apuntar a otro backend, creá un archivo `.env` con:

```
REACT_APP_API_URL=https://tu-backend.vercel.app
```

## Créditos

Foto del Volkswagen Tiguan: [Tokumeigakarinoaoshima](https://commons.wikimedia.org/wiki/File:Volkswagen_TIGUAN_TSI_R-Line_(3BA-5NDPC)_front.jpg), Wikimedia Commons, licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

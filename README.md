# Auto Rent — Frontend

Aplicación web de alquiler de autos: buscar autos por ciudad y fechas libres, ver el detalle, reservar y consultar el historial. Las personas administradoras ven todas las reservas.

**[Demo en línea](https://front-end-autos-abc123.vercel.app)** · [Backend (API en Flask)](https://github.com/ErikaHolzm/backend-autos)

<p align="center">
  <img src="docs/capturas/inicio.png" width="32%" alt="Inicio con el buscador por ciudad y fechas" />
  <img src="docs/capturas/flota.png" width="32%" alt="Sección Nuestra Flota con las tarjetas de autos" />
  <img src="docs/capturas/panel-admin.png" width="32%" alt="Panel de administración con las reservas" />
</p>

## Probar la demo

Podés crear una cuenta propia o entrar con estos usuarios de prueba:

| Rol | Email | Contraseña |
| --- | --- | --- |
| Cliente | `cliente.demo@example.com` | `ClienteDemo-2026` |
| Administrador | `admin.demo@example.com` | `AdminDemo-2026` |

Los datos de la demo son de prueba y cualquiera puede modificarlos. Para buscar, probá con Maldonado, Montevideo o Punta del Este.

## Qué hace

- **Buscar autos** por ciudad (alcanza con escribir una parte, por ejemplo «mald») y fechas; los autos ya reservados en esas fechas no aparecen.
- **Nuestra Flota:** tarjetas con foto, estado (disponible o no), características y precio por día.
- **Reservar:** buscar y mirar no pide cuenta; reservar sí. Si no iniciaste sesión, la app lo avisa antes del formulario, te lleva al login y después te devuelve al auto que estabas reservando.
- **Panel del cliente** con sus reservas y **panel de administración** con las de todas las personas.
- **Menú y pie de página** que llevan a cada sección del inicio desde cualquier página.
- Diseño responsive (compu y celular) con CSS puro.

## Tecnologías

- **Frontend:** React, React Router, Context API, Axios y CSS.
- **Backend:** Python con Flask, JWT y control de acceso por roles ([repositorio](https://github.com/ErikaHolzm/backend-autos)).
- **Base de datos:** MySQL (en la demo, TiDB Cloud, compatible con MySQL).
- **Publicación:** Vercel (frontend y backend). Cada push a `main` se publica solo.

## Estructura

```
src/
├── api/          conexión con el backend (la dirección sale de REACT_APP_API_URL)
├── components/   tarjetas, buscador, menú, pie, ScrollManager (scroll entre secciones)
├── contexts/     sesión del usuario (UserContext)
├── pages/        inicio, login, checkout, panel de administración
├── styles/       CSS de cada parte
└── utils/        formato de fechas
```

## Cómo correrlo en tu computadora

```bash
npm install
npm start          # http://localhost:3000
```

Por defecto usa el backend local en `http://localhost:5000`. Para apuntar a otro backend, creá un archivo `.env` con:

```
REACT_APP_API_URL=https://tu-backend.vercel.app
```

## Hallazgos de pruebas

Probé la versión publicada como lo haría una persona que entra por primera vez. Lo que encontré y cómo quedó:

| Caso probado | Resultado | Estado |
| --- | --- | --- |
| Abrir la demo publicada | Los autos no cargaban: la dirección del backend estaba escrita a mano como `localhost` en 6 lugares (y en uno con otro puerto) | Corregido: una sola variable de entorno |
| Ver las fechas de una reserva en Uruguay | Aparecían un día antes (una reserva del 22/11 se veía 21/11): llegan como medianoche en hora de Greenwich y se mostraban en hora local | Corregido: se muestran en UTC, el mismo día que está guardado |
| Tocar «Nuestra Flota», «Servicios» o «Testimonios» desde el detalle de un auto | No hacía nada: eran links a secciones que solo existen en el inicio. «Contacto» no llevaba a ningún lado | Corregido: llevan al inicio y bajan a la sección |
| Ir a «Servicios» recién abierto el inicio | El scroll frenaba a mitad de camino porque los autos de la flota terminaban de cargar después y empujaban la sección | Corregido: la sección se reacomoda unos segundos, sin pelearle el scroll a la persona |
| Reservar sin haber iniciado sesión | Se completaba todo el formulario y al final decía «Error al procesar la reserva», sin el motivo | Corregido: se avisa antes y, después del login, se vuelve al auto. Los errores del servidor se muestran tal cual |
| Buscar autos por ciudad y fechas | Las tarjetas decían «pasajeros» sin número y «Manual» | Corregido: mismos datos que en la flota |
| Buscar por ciudad | Tres autos no tenían ciudad cargada y nunca aparecían | Corregido en los datos |
| Panel de administración | Las tarjetas medían 480 px de alto y quedaban vacías: compartían la clase CSS de las tarjetas de la flota | Corregido: clase propia, sin cambiar la flota |
| Imagen de un auto | El sitio de origen bloqueaba que otras páginas la mostraran | Corregido: foto con licencia libre |

Los errores encontrados en el backend están en su [README](https://github.com/ErikaHolzm/backend-autos#hallazgos-de-pruebas).

## Créditos

Foto del Volkswagen Tiguan: [Tokumeigakarinoaoshima](https://commons.wikimedia.org/wiki/File:Volkswagen_TIGUAN_TSI_R-Line_(3BA-5NDPC)_front.jpg), Wikimedia Commons, licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

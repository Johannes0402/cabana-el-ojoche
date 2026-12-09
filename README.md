# Cabaña El Ojoche

Sitio de alquiler directo de la cabaña de Junior en Balgüe, Isla de Ometepe, Nicaragua. Los textos y las diecinueve fotos salen de la ficha pública. Este sitio es propio. No forma parte de Booking.com.

Direct rental site for Junior’s cabin in Balgüe, Ometepe Island, Nicaragua. The words and the nineteen photos come from the public listing. This is his own site. It is not part of Booking.com.

## Español

En el sitio están la casa, Balgüe, los tours y el scooter de Junior, y una página para pedir las noches. Una solicitud no es una reserva. Queda guardada en el navegador de quien la escribe, para copiarla o abrirla en su correo. Desde este sitio todavía no sale ningún mensaje para Junior.

### Verla en la computadora

Primero clona la carpeta. `npm` tiene que correr dentro de esa carpeta, no en la carpeta personal.

```bash
git clone https://github.com/Johannes0402/cabana-el-ojoche.git
cd cabana-el-ojoche
npm install
npm run dev
```

Abre después [http://127.0.0.1:4327](http://127.0.0.1:4327).

Hace falta Node 20 o más nuevo.

Las páginas son `/` (la casa), `/cabana-balgue`, `/balgue`, `/tours-ometepe` y `/reservar`. Esos nombres siguen lo que la gente escribe en Google: Balgüe, tours en Ometepe y el volcán Concepción. No hay redirecciones desde otras direcciones.

El sitio está en español de América Latina y en inglés. Los botones de idioma están arriba a la derecha.

### La solicitud

Las solicitudes se guardan en el `localStorage` de ese navegador, con la clave `ojoche-requests-v1`. Si se borran los datos del navegador, se pierden. Todavía no hay un buzón ni una base de datos.

## English

The site has the house, Balgüe, Junior’s tours and scooter, and a page to ask for nights. A request is not a booking. It stays in the visitor’s browser so they can copy it or open it in their own mail. This site does not send anything to Junior yet.

### Run it on a computer

Clone the folder first. `npm` has to run inside that folder, not in the home folder.

```bash
git clone https://github.com/Johannes0402/cabana-el-ojoche.git
cd cabana-el-ojoche
npm install
npm run dev
```

Then open [http://127.0.0.1:4327](http://127.0.0.1:4327).

You need Node 20 or newer.

The pages are `/` (the house), `/cabana-balgue`, `/balgue`, `/tours-ometepe`, and `/reservar`. Those names follow what people type into Google: Balgüe, tours on Ometepe, and Concepción volcano. Other addresses are not redirected.

The site is in Latin American Spanish and in English. The language buttons are at the top right.

### The request

Requests are stored in that browser’s `localStorage`, under the key `ojoche-requests-v1`. Clearing the browser data removes them. There is no mailbox or database yet.

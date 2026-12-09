# Cabaña El Ojoche

Persoonlijke verhuursite voor de cabaña van Junior in Balgüe, op Isla de Ometepe, Nicaragua. De teksten en de negentien foto’s komen van de openbare listing. Dit is een eigen site, geen onderdeel van Booking.com.

Op de site staan het huis, de omgeving, de tours en de scooter van Junior, en een aanvraagpagina. Een aanvraag is nog geen reservering. Hij blijft in de browser van de bezoeker staan, zodat die hem kan kopiëren of in zijn eigen mail kan openen. Er gaat vanaf deze site nog geen bericht naar de gastheer.

## Lokaal draaien

Eerst de map clonen. `npm` moet in die map draaien, niet in je thuismap.

```bash
git clone https://github.com/Johannes0402/cabana-el-ojoche.git
cd cabana-el-ojoche
npm install
npm run dev
```

Open daarna [http://127.0.0.1:4327](http://127.0.0.1:4327).

De pagina’s heten `/` (de casa), `/cabana-balgue`, `/balgue`, `/tours-ometepe` en `/reservar`. Die namen volgen wat mensen in Google typen: Balgüe, tours op Ometepe, en de vulkaan Concepción. Er zijn geen doorverwijzingen vanaf andere adressen.

Je hebt Node 20 of nieuwer nodig.

De site is in het Spaans (Latijns-Amerikaans) en het Engels. De taalknoppen staan rechtsboven. Er is geen Nederlandse versie.

## Aanvraag

De aanvragen worden in `localStorage` van die browser bewaard, onder de sleutel `ojoche-requests-v1`. Wis je de browsergegevens, dan zijn ze weg. Een mailbox of database is er nog niet.

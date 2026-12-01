# Arheo Portal

Interaktivna mapa arheoloških nalazišta na području općine Vitez — prahistorijske gradine, rimska naselja,
stećci i 3D modeli nalaza.

Autori: **Suana Hurem** (arheologija) i **Kemal Beganović** (razvoj).

## Pokretanje

```bash
npm install
npm start        # http://localhost:3000
npm test         # provjera podataka o nalazištima
npm run build    # produkcijski build u /build
```

## Struktura

```
src/
  config.js                 ← e-mail i društvene mreže (popuniti prije objave!)
  data/sites.js             ← SVA nalazišta + periodi, boje, formatiranje godina
  data/sites.test.js        ← automatska provjera podataka (ID-jevi, godine, koordinate)
  components/
    MapComponent.js         ← maptalks mapa, obojeni markeri, satelit/karta, "Blizu mene"
    SiteDetailModal.js      ← detalji, galerija, 3D, upute, dijeljenje
    ArtifactViewer.js       ← 3D preglednik (učitava se tek na klik)
    ModelCanvas.js          ← three.js dio (odvojen chunk)
    TimelineSlider.js       ← raspon godina s dva klizača
  pages/                    ← Početna, Istraži, O nama, Podrži nas, 404
public/models/              ← .glb 3D modeli
```

## Dodavanje novog nalazišta

U `src/data/sites.js` dodajte objekat s **novim, jedinstvenim `id`**:

```js
{
    id: 30,
    name: 'Naziv',
    location: 'Selo - Vitez, BiH',
    description: 'Opis…',
    era: 'Rimsko doba',
    yearFrom: -50,          // negativno = prije nove ere
    yearTo: 400,
    type: 'Rimsko naselje',
    coords: [44.15, 17.79], // [lat, lng]
    image: 'https://…/naslovna.jpg',
    gallery: ['https://…/1.jpg'],
    models: [{ path: '/models/model.glb', label: 'Naziv modela' }], // opcionalno
    pdfUrl: '/documents/rad.pdf',  // opcionalno, prikazuje se samo ako postoji
    audioUrl: '/audio/vodic.mp3',  // opcionalno
},
```

Period (boja markera) se računa automatski iz `yearFrom` / `yearTo`.

## Korisni linkovi unutar portala

- `/explore?site=27` — otvara direktno nalazište (npr. za QR kod na info-tabli)
- `/explore?period=antika` — samo rimska nalazišta (`prahistorija`, `antika`, `srednji-vijek`, `visesloj`)
- `/explore?modeli=1` — samo nalazišta s 3D modelom

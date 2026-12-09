# Anatomia – 3D-Atlas des menschlichen Körpers

Interaktiver 3D-Anatomieatlas auf Deutsch, als Web-App/PWA (läuft im Browser auf iPhone, iPad und PC).

**Funktionen**
- 3D-Körper drehen, zoomen, verschieben (Touch und Maus)
- Organsysteme ein-/ausblenden und transparent stellen: Skelett, Knorpel & Bänder, Muskeln, Organe, Gehirn & Nerven, Arterien, Venen, Haut
- Struktur antippen: deutscher Name, lateinischer Fachbegriff, Kurzbeschreibung
- Suche (deutsch, lateinisch, englisch, Alltagsbegriffe wie „Herz“ oder „Oberschenkel“)
- Isolieren, Ausblenden, Transparent, Röntgenmodus
- Lernmodus: „Finde die Struktur“ und „Was ist markiert?“
- Offline nutzbar (Service Worker), installierbar auf dem Homescreen

## Projektstruktur
- `app/` – die fertige statische Web-App (wird auf GitHub Pages veröffentlicht)
- `tools/` – Build-Skripte: BodyParts3D-OBJ → komprimiertes GLB + `structures.json`

## Modell neu bauen
```
cd tools
npm install
node build.mjs <ordner-mit-bodyparts3d-daten>
```
Der Ordner braucht `obj/partof_BP3D_4.0_obj_99/` und `isa/isa_BP3D_4.0_obj_99/` (entpackte ZIPs von der BodyParts3D-Downloadseite).

## Lokal starten
```
node tools/serve.mjs 8080
```

## Lizenzen
Siehe [LICENSE.md](LICENSE.md). 3D-Daten: BodyParts3D © DBCLS, CC BY-SA 2.1 JP.

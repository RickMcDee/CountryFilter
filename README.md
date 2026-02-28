# CountryFilter

Eine Angular-App, die beliebte Filme nach Herkunftsland filtert. Nach der Auswahl eines Landes aus der Dropdown-Liste werden die populärsten Produktionen dieses Landes als Poster-Grid mit Titel angezeigt.

Die Daten werden über die API von [The Movie Database (TMDB)](https://www.themoviedb.org/) bereitgestellt.

---

## Voraussetzungen

- Node.js 22+
- Ein TMDB API Key ([kostenlos erhältlich](https://www.themoviedb.org/settings/api))

---

## Lokale Entwicklung

### 1. Abhängigkeiten installieren

```bash
npm install
```

### 2. API Key konfigurieren

```bash
cp public/env.js.example public/env.js
```

`public/env.js` öffnen und den eigenen TMDB API Key eintragen:

```js
window.__env = {
  TMDB_API_KEY: 'dein-api-key'
};
```

Diese Datei ist gitignored und wird nie ins Repository eingecheckt.

### 3. Entwicklungsserver starten

```bash
ng serve
```

Die App ist unter `http://localhost:4200` erreichbar.

---

## Docker

### Image bauen

```bash
docker build -t country-filter .
```

### Container starten

Der API Key wird zur Laufzeit über die Umgebungsvariable `TMDB_API_KEY` übergeben:

```bash
docker run -p 8080:80 -e TMDB_API_KEY=dein-api-key country-filter
```

Die App ist anschließend unter `http://localhost:8080` erreichbar.

> Der API Key wird erst beim Start des Containers in die statische Datei `env.js` geschrieben und ist nicht im Image enthalten.

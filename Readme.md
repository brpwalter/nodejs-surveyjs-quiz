# Node.js & SurveyJS Quiz-Anwendung

Eine interaktive Quiz-Anwendung, die ein **Node.js (Express)** Backend für die Auswertung und Validierung nutzt und das Frontend dynamisch über die **SurveyJS Form Library** rendert. Nach Abschluss des Quiz erhält der Nutzer eine detaillierte Auswertung mit richtig/falsch markierten Fragen.

## Features

- ⏱ **Zeitlimit:** Globales Zeitlimit für das gesamte Quiz (z. B. 60 Sekunden).
- 📊 **Fortschrittsanzeige:** Visuelle Fortschrittsanzeige während des Durchlaufs.
- 🔒 **Sichere Auswertung:** Die Punkteberechnung und Validierung der Antworten erfolgt geschützt auf dem Server.
- ❌✔ **Detaillierte Ergebnisse:** Direktes visuelles Feedback am Ende des Quiz (grüne/rote Indikatoren für jede Frage inklusive Einblendung der korrekten Lösung bei Fehlern).

---

## Projektstruktur

```text
nodejs-surveyjs-quiz/
├── public/
│   └── index.html    # Frontend (SurveyJS UI & Logik)
├── server.js         # Backend (Express Server & Quiz-Schema)
├── package.json      # Node.js Projektspezifikation
└── README.md         # Projektdokumentation
```

---

## Installation & Start

### 1. Voraussetzungen
Stelle sicher, dass [Node.js](https://nodejs.org) (Version 14 oder höher) auf deinem System installiert ist.

### 2. Repository herunterladen und Ordner betreten
```bash
mkdir nodejs-surveyjs-quiz
cd nodejs-surveyjs-quiz
```

### 3. Abhängigkeiten installieren
Initialisiere das Projekt und installiere das Express-Framework:
```bash
npm init -y
npm install express
```

### 4. Anwendung starten
Starte den lokalen Entwicklungsserver:
```bash
node server.js
```

### 5. Im Browser öffnen
Öffne die Anwendung unter folgender Adresse in deinem Webbrowser:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## API-Endpunkte (Backend)

Der Express-Server stellt zwei zentrale Routen zur Verfügung:

### `GET /api/quiz`
Gibt das vollständige Quiz-Schema im JSON-Format an das Frontend zurück. Hier werden Fragen, Antwortmöglichkeiten und die korrekten Lösungen definiert.

### `POST /api/results`
Nimmt die Antworten des Benutzers im JSON-Format entgegen, gleicht sie mit den korrekten Antworten ab und liefert das Gesamtergebnis sowie die Detail-Auswertung zurück.

**Anfrage-Body (Beispiel):**
```json
{
  "question1": "B",
  "question2": "A"
}
```

---

## Verwendete Technologien

- **Backend:** [Node.js](https://nodejs.org) mit [Express.js](https://expressjs.com)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla ES6)
- **Quiz-Engine:** [SurveyJS Form Library](https://surveyjs.io) (via CDN)

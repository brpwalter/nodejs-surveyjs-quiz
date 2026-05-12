import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Quiz-Definition (SurveyJS-JSON-Format)
const quizSchema = {
    title: "Node SurveyJS Quiz",
    showProgressBar: "bottom",
    showTimerPanel: "top",
    maxTimeToFinish: 60, // Zeitlimit für das gesamte Quiz in Sekunden
    firstPageIsStarted: true,
    startSurveyText: "Quiz starten",
    pages: [
        {
            elements: [{
                type: "html",
                html: "Willkommen zum Quiz! Du hast 60 Sekunden Zeit."
            }]
        },
        {
            elements: [{
                type: "radiogroup",
                name: "question1",
                title: "Was ist Node.js?",
                "isRequired": true,
      "requiredErrorText": "This field is mandatory.",
                choices: [
                    { value: "A", text: "Ein Framework für CSS" },
                    { value: "B", text: "Eine JavaScript-Laufzeitumgebung" },
                    { value: "C", text: "Eine relationale Datenbank" }
                ],
                correctAnswer: "B"
            }]
        },
        {
            elements: [{
                type: "radiogroup",
                name: "question2",
                title: "Welcher Befehl initialisiert ein neues npm-Projekt?",
                "isRequired": true,
      "requiredErrorText": "This field is mandatory.",
                choices: [
                    { value: "A", text: "npm start" },
                    { value: "B", text: "npm install" },
                    { value: "C", text: "npm init" }
                ],
                correctAnswer: "C"
            }]
        }
    ]
};

// Route für die Quiz-Konfiguration
app.get('/api/quiz', (req, res) => {
    res.json(quizSchema);
});

// Route für die Auswertung
app.post('/api/results', (req, res) => {
    const userAnswers = req.body;
    let score = 0;
    let maxScore = 0;
    const details = []; // Speichert die Auswertung pro Frage

    quizSchema.pages.forEach(page => {
        if (page.elements && Array.isArray(page.elements)) {
            page.elements.forEach(question => {
                if (question.correctAnswer) {
                    maxScore++;
                    
                    const userAnswer = userAnswers[question.name];
                    const isCorrect = userAnswer === question.correctAnswer;
                    
                    if (isCorrect) {
                        score++;
                    }

                    // Finde den Text der gegebenen Antwort heraus
                    const chosenChoice = question.choices.find(c => c.value === userAnswer);
                    const correctChoice = question.choices.find(c => c.value === question.correctAnswer);

                    details.push({
                        title: question.title,
                        isCorrect: isCorrect,
                        userAnswerText: chosenChoice ? chosenChoice.text : "Keine Antwort",
                        correctAnswerText: correctChoice ? correctChoice.text : ""
                    });
                }
            });
        }
    });

    // Sende Punkte und Detail-Auswertung zurück
    res.json({ score, maxScore, details });
});

app.listen(PORT, () => {
    console.log(`Server läuft unter http://localhost:${PORT}`);
});

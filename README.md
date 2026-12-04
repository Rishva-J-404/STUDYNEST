# STUDYNEST

**StudyNest** is a responsive three-page student study blog and focus planner built with pure HTML5, CSS3, and Vanilla JavaScript (Warm Collegiate Editorial theme: Navy Blue `#1B365D`, Soft Sky Blue `#E6F2FA`, Cream `#FDFBF7`, and Soft Yellow `#FFF3B0`).

## Pages

- `index.html` — Home page (Hero section, StudyNest overview, Featured Study Tips, motivational quote, and benefits)
- `tips.html` — Study Tips page (Six Essential Study Techniques, Study Techniques Reference Glossary, local MP3 ambience audio player, local MP4 Whiteboard Recall strategy video, and Cornell Notes YouTube lesson)
- `planner.html` — Study Planner page (Weekly Study Timetable, interactive 25-minute Pomodoro Focus Timer, Daily Study Checklist, Study Goal Tracker, and validated Student Feedback Form)

## Project Structure

```text
StudyNest/
├── index.html
├── tips.html
├── planner.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── ... (local PNG illustrations)
├── media/
│   ├── focus-study-ambience.mp3
│   ├── study-tips-walkthrough.mp4
│   └── MEDIA_GUIDE.txt
├── README.md
└── README.txt
```

## Running Locally

For full inline YouTube embed support in `tips.html`, serve the folder over `http://localhost`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or use VS Code Live Server).

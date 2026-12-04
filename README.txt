================================================================================
StudyNest - Blog for Study Tips (College HTML/CSS/JS Assignment)
================================================================================

1. PROJECT OVERVIEW
-------------------
StudyNest is a beginner-friendly, responsive three-page student blog built with
pure HTML5, CSS3, and Vanilla JavaScript (no external frameworks, CDNs, or
backend databases). It teaches practical study techniques, embeds study media,
and provides an interactive weekly study planner and Pomodoro timer.

2. FOLDER STRUCTURE
-------------------
StudyNest/
├── index.html          -> Home page (Hero, intro, featured tips, quote, benefits)
├── tips.html           -> Study Tips page (6 detailed methods, lists, audio, video, iframe)
├── planner.html        -> Study Planner page (Timetable, timer, checklist, forms)
├── css/
│   └── style.css       -> Shared responsive CSS3 stylesheet
├── js/
│   └── script.js       -> Shared Vanilla JavaScript interactivity & validation
├── images/             -> Local study illustration images used across all pages
├── media/              -> Place your local MP3 and MP4 media files here
│   └── MEDIA_GUIDE.txt -> Instructions for adding media files
└── README.txt          -> This documentation file

3. HOW TO RUN THE PROJECT
-------------------------
Option A (Direct Browser Open):
  1. Open the StudyNest folder on your computer.
  2. Double-click "index.html" to open it in Chrome, Edge, Firefox, or Safari.
  3. Use the top navigation bar to move between Home, Study Tips, and Study Planner.

Option B (Local Development Server - Recommended for YouTube iframe embeds):
  Some browsers restrict YouTube iframes when opened directly from a "file://" path.
  If the embedded YouTube player does not display over file://, run a local server:
  - In VS Code: Install "Live Server", right-click index.html -> "Open with Live Server".
  - Or via Python in terminal inside StudyNest/:
      python -m http.server 8000
    Then visit http://localhost:8000 in your browser.

4. ADDING LOCAL AUDIO & VIDEO FILES (StudyNest/media/)
------------------------------------------------------
To avoid fake dummy binaries, tips.html references two clear placeholder paths:
  - media/focus-study-ambience.mp3   (for the HTML5 <audio> player)
  - media/study-tips-walkthrough.mp4 (for the HTML5 <video> player)

Add your own MP3 and MP4 files to StudyNest/media/ with those exact filenames.

5. REPLACING THE YOUTUBE IFRAME VIDEO
-------------------------------------
In tips.html, locate the <iframe> inside the "Multimedia Study Corner" section:
  src="https://www.youtube-nocookie.com/embed/nX-xshA_0m8"

To embed a different educational video:
  1. Open the YouTube video in your browser and copy the ID after "v=" in the URL
     (for example, in https://www.youtube.com/watch?v=mLhwdITTrfE, the ID is mLhwdITTrfE).
  2. Replace "nX-xshA_0m8" in the iframe src with your new video ID.

6. FEATURES IMPLEMENTED
-----------------------
- Responsive navigation bar with active link states and mobile toggle menu
- Full semantic HTML5 hierarchy (h1 through h6), text formatting, lists, and tables
- HTML table using cellpadding="10" and cellspacing="6" with clean CSS styling
- Interactive 25-minute Pomodoro Focus Timer (Start, Pause, Reset)
- Daily Study Checklist with live completion counter
- Study Goal Tracker form and validated Student Feedback form (no backend needed)
================================================================================

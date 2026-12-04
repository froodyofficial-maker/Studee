# Studee

A study app for Grade 9 (MYP 4, Term 1) Maths, Chemistry, Physics and Biology.

- **Reels:** 50 short animated lessons. The words sit on the video and the visuals show what the text describes. Each reel stops to let you predict, then hands you the controls.
- **Last-minute prep:** short notes on the whole science syllabus, with key points, formulas and common mistakes. Searchable and printable.
- **Plan:** add your FAs, SAs and TEAs. The next one decides what comes first. "Science" means chemistry, physics and biology in one paper.
- **Papers:** themed 10-minute papers and written exam practice marked against mark schemes.
- **Dum-Dum:** a confused robot with a wrong idea. Explain the right one to bring its confusion down.
- **Profile:** weak subjects, achievements, friends and chat, and themes (Auto, Night, Ink, Paper).

## Running it

It's a static site with no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

Progress is saved in the browser. Friends, chat, account sync and AI marking use the Claude artifact runtime (`window.claude`), so they only work when Studee runs as a Claude artifact. Elsewhere the app falls back to offline marking and local storage.

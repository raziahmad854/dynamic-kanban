# Dynamic Kanban Board

A simple vanilla JS Kanban board with three columns (To Do, In Progress, Done), draggable task cards, and localStorage persistence.

## Features
- Create tasks (title + description)
- Drag & drop between columns
- Persist tasks in `localStorage`
- Modular JS (separate files for utils, storage, state, DOM, DnD, app)

## Run locally
No build step needed. Just open `index.html` in your browser.

## Deploy
- **GitHub Pages**: Push to a repo, then Settings → Pages → Deploy from branch (root).  
- **Vercel/Netlify**: Import the repo; it's a static site.

## File structure
```
dynamic-kanban/
  index.html
  styles.css
  js/
    app.js
    dnd.js
    dom.js
    state.js
    storage.js
    utils.js
```

## Notes
- Data model: `{ id, title, description, status, createdAt }`
- Storage key: `kanban_tasks_v1`

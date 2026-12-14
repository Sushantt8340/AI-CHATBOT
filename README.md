All Notes & Code for Forward Deployed Engineer Playlist at Coder Army.

Playlist Link : https://youtube.com/playlist?list=PLWSlr9idVBc0&si=cr72JaMeeG5fFgPG

## Deployment

This app has a Node/Express backend, so GitHub Pages is used only for the frontend.

1. Create a GitHub repository and push this project.
2. In Render, create a Blueprint using `render.yaml`.
3. Set `GROQ_API_KEY` in Render and add `CORS_ORIGIN` with the exact GitHub Pages origin.
4. Update [frontend/config.js](frontend/config.js) with the Render service URL.
5. Enable GitHub Pages for the `frontend` folder or deploy that folder through a Pages workflow.

Never commit `.env` or API keys. Rotate the existing Groq key before deployment.

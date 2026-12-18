# Maintaining the GTM pipeline site

Edit `index.src.html`. For a workflow change, add an entry under Pipeline changelog describing the previous and new behavior. For a schema change, name the workbook and list the exact columns added, removed or renamed. Link the relevant code or commit. Keep visual-only edits out of the pipeline history.

Render the standalone page using the visual-explainer kit from the project root:

```sh
node ~/.codex/skills/visual-explainer/kit/render.mjs pages/gtm-pipeline/index.src.html
```

Commit the source and rendered `pages/gtm-pipeline/index.html` together. A push to `main` triggers the Pages build. The root entry point includes the rendered walkthrough, and the Pages configuration limits the site to that entry point. The public changelog section is at `https://skywalker1080.github.io/specops-gtm/#versions`.

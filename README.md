# AI Chat

A simple, framework-free chatbot foundation hosted on GitHub Pages. It is plain
HTML, CSS, and vanilla JavaScript — no build step, no backend, and no API keys.

## Features

- Clean chat layout: header, scrollable message area, and a composer at the bottom
- User messages on the right, bot messages on the left, with distinct bubbles
- **Enter** sends a message; **Shift + Enter** adds a new line
- Auto-scrolls to the newest message
- Animated "typing..." indicator while the bot thinks
- Placeholder reply from `getBotReply(message)` after a 1-second delay
- Chat history saved in `localStorage`, with a **Clear chat** button
- Responsive on mobile, with light/dark mode toggle (remembers your choice)

## Files

```
index.html        Chat UI markup
css/style.css     Layout, bubbles, themes, responsive styles
js/app.js         Chat logic, storage, and getBotReply()
README.md         This file
```

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static
server, for example:

```bash
cd "AI Bot"
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. **Create a repository.** Go to <https://github.com/new>, name it something
   like `ai-chat`, leave it public (required for free Pages), and create it.
2. **Add these files to the repo.** In the repo, click **Add file → Upload files**
   and upload `index.html`, the `css/` folder, the `js/` folder, and `README.md`.
   Or push from your machine:

   ```bash
   git clone https://github.com/<your-username>/ai-chat.git
   cd ai-chat
   # copy index.html, css/, js/, README.md here
   git add index.html css js README.md
   git commit -m "Add AI chat foundation"
   git push
   ```

   Make sure `index.html` is at the **root** of the repository (not inside a
   subfolder). All links in the HTML are relative, so root and project repos
   both work.
3. **Enable Pages.** In your repo, go to **Settings → Pages** (left sidebar).
4. **Set the source.** Under **Build and deployment → Source**, choose
   **Deploy from a branch**. Under **Branch**, select `main` and folder
   **/ (root)**, then click **Save**.
5. **Wait a minute.** GitHub builds the site; a green "Your site is live at ..."
   message appears at the top of the Pages settings page.
6. **Open the site.** Your URL will be
   `https://<your-username>.github.io/ai-chat/`. If you used a repo named
   `<username>.github.io`, the URL is `https://<username>.github.io/`.

Any future push to `main` updates the live site automatically.

## Adding a real AI later

Open `js/app.js` and replace the body of `getBotReply(message)`. Everything else
(the UI, typing indicator, storage, and scroll behavior) stays the same. Keep API
keys on a backend or a serverless function — never put them in client-side code
for a GitHub Pages site.

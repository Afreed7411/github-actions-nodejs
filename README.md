# GitHub Actions Demo App (API + EJS Website)

A small Node.js + Jest + EJS project designed for teaching students how **Build, Test, Deploy, and `npm start`** work with GitHub Actions.

## Local Usage

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the EJS website (`dist/index.html` and `dist/build-info.json`):
   ```bash
   npm run build
   ```

3. Run all Jest tests (calculator unit tests, JSON API tests, and EJS website tests):
   ```bash
   npm test
   ```

4. Start the EJS website:
   ```bash
   npm start
   ```
   Then open http://localhost:3000 in your browser.

   *(Optional)* You can also run the original standalone JSON API server with:
   ```bash
   npm run start:api
   ```

## Teaching Demo: Show Students Live Changes

1. Open [src/siteConfig.js](src/siteConfig.js) or [views/index.ejs](views/index.ejs) and change `bannerText` or `themeColor` (e.g., `#16a34a` green).
2. Run locally to preview:
   ```bash
   npm run build
   npm test
   npm start
   ```
3. Commit and push to a branch or `main` to watch `.github/workflows/ci.yml` run:
   - **build** job: runs `npm install` and `npm run build`, uploads `dist/`
   - **test** job: runs `npm test` (Jest)
   - **deploy** job (on `push` to `main`): downloads `dist/`, starts `npm start`, verifies `/health` and `/`, and logs a deployment summary
4. For a failure demo, break a function in `src/calculator.js` or an assertion in `tests/website.test.js` on a Pull Request and show how the **test** job blocks **deploy**.

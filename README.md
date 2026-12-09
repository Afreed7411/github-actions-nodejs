# GitHub Actions Demo App

A small Node.js + Jest project designed for teaching students how Continuous Integration works with GitHub Actions.

## Local Usage

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests with Jest:
   ```bash
   npm test
   ```

3. Start the server:
   ```bash
   npm start
   ```
   Then visit:
   - http://localhost:3000/
   - http://localhost:3000/health
   - http://localhost:3000/add?a=2&b=3
   - http://localhost:3000/subtract?a=5&b=2

## Teaching Demo Idea

1. Push this repo to GitHub (`main` branch) and open the **Actions** tab to see the workflow in `.github/workflows/ci.yml` run `npm install` and `npm test` automatically.
2. Create a new branch, intentionally break a function in `src/calculator.js` (for example, `return a - b;` inside `add`), and open a Pull Request to `main`.
3. Show students how GitHub Actions catches the failing Jest test before merging.
4. Fix the bug, push again, and show the green passing check.

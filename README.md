# Bank App
React assignment — Parts 1–4.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite. Use Node.js 20 or newer.

## Features
- Four initial accounts, reusable cards, header and footer.
- Add and delete accounts, synchronized account count, localStorage persistence.
- BankContext and BankProvider share state and actions via useContext.
- React Router: Home `/`, Add Account `/add-account`, About `/about`.
- NavLink navigation without full page reloads.
- AccountForm validates six-digit unique account numbers (demo convention).

## Manual test
1. Home shows four accounts on a fresh browser.
2. Open Add Account and create a unique account. Home shows five.
3. Delete one account; count becomes four.
4. Refresh and navigate to About; account count remains correct.
5. Try a duplicate account number; the form displays an error.

## GitHub submission
Create a repository named `bank-app`, then run:
```bash
git init
git add .
git commit -m "Complete Bank App Parts 1-4"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bank-app.git
git push -u origin main
```
Replace YOUR_USERNAME with your GitHub username. For a hosted BrowserRouter app, configure the host to serve index.html for unknown paths.

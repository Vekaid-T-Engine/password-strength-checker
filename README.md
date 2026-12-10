# Password Strength Checker

A small cybersecurity learning application built with plain HTML, CSS, and JavaScript. It gives immediate, browser-side feedback about password length, character variety, common patterns, and predictable runs.

## Run it

1. Save `index.html`, `styles.css`, and `script.js` in the same folder.
2. Open `index.html` in a recent web browser.
3. Type a sample password to see the strength label and recommendations update.
4. Use **Show/Hide** to change whether the password is visible. Use **Clear password** to remove it from the input and reset the checker.

No server, build step, paid service, or external dependency is needed.

## Privacy

The app has no network code, analytics, external scripts, or storage calls. It checks the value in the input element in the browser and does not send or save it. Clearing the input removes it from the app. Avoid typing a real password into any learning demo; test with an invented one.

## How the code works

- `index.html` provides the password field, feedback area, recommendations, and buttons.
- `styles.css` styles the layout and adapts it to narrow screens. It also includes focus styles and reduced-motion support.
- `script.js` listens for input changes, applies simple checks, and updates the page. It uses `textContent` for displayed messages and does not store the password in browser storage.

The score is a simple heuristic: it considers length, character variety, and a few common or predictable patterns. It is not a formal security measurement, and it does not check password breaches or estimate real-world cracking time. A long, unique passphrase or a password manager-generated password is usually preferable to relying on symbols alone.

## Try it yourself

- Try a short password, then a longer invented passphrase.
- Add or remove uppercase letters, digits, or symbols and observe the feedback.
- Try a predictable sequence or repeated characters to see the warning.
- Resize the browser window to test the responsive layout.
- Disconnect from the internet before opening the page; the app should still work.
- Use your browser’s developer tools and inspect the Network tab. Typing should not create app network requests.

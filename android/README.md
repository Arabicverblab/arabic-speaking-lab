# Arabic Speaking Lab — Android app

A small WebView app that opens https://arabic-speaking-lab.pages.dev/ , so every
change to the website reaches the app by itself (no new download).

- `assets/tts.js` gives the page a `speechSynthesis` that speaks through Android's
  own text-to-speech (WebView has no speech of its own).
- Outside links (WhatsApp, mail) open in their own apps; Back goes back a page.
- The page itself keeps working offline after the first opening (its service worker).

Build: pushing to the `android` branch runs `.github/workflows/android.yml`, which
puts an unsigned, aligned APK on the `android-dist` branch. It is signed outside
GitHub (APK Signature Scheme v2); the signing key is never in this repository.

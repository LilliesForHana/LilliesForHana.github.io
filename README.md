# lilliesforhana

- `index.html`  the site (secret-code gate, bouquet, letter, writings, drawing)
- `admin.html`  control panel (colors, bouquet, drawing, music, texts, writings)
- `firestore.rules`  Firestore security rules
- `firebase.json`  lets the Firebase CLI deploy the rules
- `.nojekyll`  tells GitHub Pages to serve the files as they are

## One-time Firebase setup (project `lillies-for-hana`)

1. **Authentication > Sign-in method**: enable **Email/Password**.
2. **Authentication > Users**: add your own user (email + password). This is the login for `admin.html`.
   Do not let anyone else sign up: any logged-in user can write.
3. **Firestore Database**: create the database if it does not exist yet.
4. **Firestore > Rules**: paste the contents of `firestore.rules` and press **Publish**.
   (Or run `firebase deploy --only firestore:rules`.)
5. **Authentication > Settings > Authorized domains**: add `YOUR-USERNAME.github.io`
   (and your custom domain if you have one). Without this, login on `admin.html` fails.

## Deploy on GitHub Pages

Push these files to the root of a repo, then **Settings > Pages > Deploy from branch > main / (root)**.
The site is at `https://YOUR-USERNAME.github.io/REPO/` and the admin at `.../admin.html`.

## First use

Open `admin.html`, log in, go to **Writings** and press **Import the starter writings** once.
Changes made in the admin appear on an open site by themselves (settings) or on the next visit (texts).

## Firestore data

- `site/settings`  numbers, colors and switches from the admin tabs
- `site/content`   website texts
- `notes/*`        writings

## Admin extras

- **Live preview**: the frame at the top of `admin.html` shows every change instantly, before you save.
- **Download site.json**: if Firestore is ever unreachable, press this button in the admin and put the file next to
  `index.html` in the repo. The site reads it as a fallback (Firestore values win when Firestore works).
  It holds settings and texts; writings live only in Firestore.

## Music playlist

The built-in ambient music stays the default. To add your own songs:

1. Put your audio files (mp3, m4a, ogg or wav) in the `music` folder of this repo and push.
   Use file names without spaces, for example `my-song.mp3`.
2. In `admin.html`, open the **Playlist** tab, add each song (name and link such as `music/my-song.mp3`) and use the Test button.
3. In the **Sound and gate** tab set **Background music** to **My playlist** (optionally Shuffle) and press **Save**.

YouTube and Spotify links cannot be played; they are not audio files. If the playlist is empty or not selected, the ambient music plays.

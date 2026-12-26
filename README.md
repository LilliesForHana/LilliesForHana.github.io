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

## Drawing styles and growth

Flowers on the draw page grow out of the line you draw: the stem rises first, then the leaves unfurl, then the bells open.
In `admin.html`, Drawing tab: **Growing time** sets how long a flower takes, **Drawing style** picks the look
(Dots, Hearts, ASCII, Binary, 8-bit, Stitch, Watercolor, Stars, Sketch, Bubbles), and **Let her switch the style** shows
a row of style buttons under the drawing so she can change it herself. Changing the style restyles every flower already drawn.

## Playlist on the site, and finer art

- When the playlist has songs, a **♫** button appears in the top bar. It opens a scrollable list with the song names you typed in the admin.
  Tap a song to play it; tap "Soft ambient" to go back to the built-in music. Use **Rename** in the admin's Playlist tab to change a name.
- **Style detail size** (admin, Drawing tab) makes the ASCII, Binary, 8-bit, Hearts and other styles finer or chunkier. Smaller values show the flower shape more clearly.

## Hand-drawn style

A new drawing style, **Hand-drawn**, draws each flower with pencil/chalk-like outlines and soft color washes.
Pick it in `admin.html` (Drawing tab, Drawing style) or from the buttons under the draw pad.

## Music modes and the playlist button

- **Background music** (admin, Sound and gate tab): *Built-in ambient* (the original sound, default), *My playlist*, or
  *Intro, then my playlist* (the original sound plays first, then fades into your songs after the chosen number of seconds).
- A floating **♫** button on the site opens the playlist from anywhere. On phones the music, next-song and day/night buttons
  sit in a small stack above it, because the top bar has no room for them.

## The rooms (8 small pages)

The `rooms` folder holds eight separate pages, each with a different art style from the drawing page:
`window.html` (Watercolor), `unsent.html` (ASCII), `hold.html` (Hand-drawn), `distance.html` (Dots),
`room.html` (8-bit), `voice.html` (Binary), `stars.html` (Stars), `days.html` (Stitch).

- Upload the whole `rooms` folder and the `voice` folder next to `index.html`.
- In `admin.html`, open the **Links** tab and press **Add all 8 rooms**, then **Save**. A "For you" link then appears in the top bar of the site.
  You can also add any other link, reorder, edit or delete them.
- In the **Rooms** tab you edit every text of every room (the words under the fog, the unsent messages, the letter,
  the dates for the distance counter and the days, the memories on the stars...). Press **Save**; the rooms update by themselves.
- Voicemails: upload your recordings to the `voice` folder and list them as `Title | voice/file.m4a` in the Rooms tab.
- Rooms use the same Firestore document area `site/rooms`, so the rules you already published are enough.

## Write to me (letters and song ideas from her) - IMPORTANT: publish the new rules

The site has a **Write** page where she can send you a letter or suggest a song. You read them in `admin.html`, **Inbox** tab
(unread messages are counted on the tab). For this to work you MUST publish the updated `firestore.rules`:

1. Firebase console > Firestore Database > **Rules**.
2. Paste the whole contents of `firestore.rules` from this folder, press **Publish**.

The rules let anyone ADD a message (with strict size and field checks) but only you, logged in on the admin, can read, edit or delete them.
In the Inbox you can mark messages read/unread, delete them, and press **Prepare in playlist** on a song idea (it opens the Playlist tab with the name filled in;
upload the song file to the `music` folder and paste its link). Her unsent drafts are kept on her own device until she sends them.

## Better playlist

- On the site, the playlist panel (the round button in the bottom-right corner) now has a position bar with minutes and seconds,
  previous / back 10 s / play-pause / forward 10 s / next, and a volume slider (remembered on her device).
- In the admin Playlist tab, **Start / end** sets the minutes and seconds each song plays between (for example start at 1:05, stop at 1:40).
  **Test** plays it the same way.

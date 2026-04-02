# Music Player App - Deezer Edition

A small React Native music search app built with Expo. It uses the free Deezer public API, so there is no login or API key setup required.

## Run It

```bash
npm install
npm start
```

## What It Does

- Search songs and artists on Deezer
- Show search results in a scrollable list
- Open a now-playing screen for each track
- Display preview links when Deezer provides them

## Project Structure

```
src/
├── config.js
├── services/
│   └── deezerService.js
├── screens/
│   ├── SearchScreen.js
│   └── PlayerScreen.js
└── components/
    ├── SearchBar.js
    └── SongCard.js
```

## Notes

- Deezer search is public and free to use.
- Some tracks may not include a preview URL.
- The home screen starts empty until you search.

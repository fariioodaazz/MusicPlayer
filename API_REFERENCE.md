# API Reference - Deezer

## Search Tracks

**Endpoint:** `GET https://api.deezer.com/search?q={query}`

### Example

```http
GET https://api.deezer.com/search?q=taylor%20swift
```

### Response Mapping

The app maps Deezer fields to the UI model:

```javascript
{
  id: String(track.id),
  name: track.title,
  artist: track.artist?.name,
  album: track.album?.title,
  image: track.album?.cover_medium,
  duration: track.duration * 1000,
  uri: track.link,
  previewUrl: track.preview,
}
```

## Notes

- Deezer search is public.
- Some results may not include a preview.
- No auth token is required for basic search.

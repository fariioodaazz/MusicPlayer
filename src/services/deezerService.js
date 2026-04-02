import { DEEZER_API_URL } from '../config';

export const searchTracks = async (query) => {
  try {
    const response = await fetch(
      `${DEEZER_API_URL}/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Deezer search failed (${response.status}): ${text}`);
    }

    const data = await response.json();

    return (data.data || []).map((track) => ({
      id: String(track.id),
      name: track.title,
      artist: track.artist?.name || 'Unknown Artist',
      album: track.album?.title || 'Unknown Album',
      image: track.album?.cover_medium || track.album?.cover || null,
      duration: (track.duration || 0) * 1000,
      uri: track.link,
      previewUrl: track.preview,
    }));
  } catch (error) {
    console.error('Error searching Deezer tracks:', error.message);
    throw error;
  }
};
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { createAudioPlayer, setAudioModeAsync, useAudioPlayerStatus } from 'expo-audio';

const PlayerScreen = ({ route, navigation }) => {
  const { song } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  const player = useMemo(
    () => createAudioPlayer(song.previewUrl ? { uri: song.previewUrl } : null, { updateInterval: 250 }),
    [song.previewUrl]
  );

  const status = useAudioPlayerStatus(player);
  const isPlaying = status?.playing || false;
  const isLoading = status ? !status.isLoaded : false;
  const positionMillis = Math.floor((status?.currentTime || 0) * 1000);
  const durationMillis = Math.floor((status?.duration || 0) * 1000) || song.duration || 0;

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'duckOthers',
    }).catch((error) => {
      console.warn('Unable to set audio mode:', error);
    });

    return () => {
      player.remove();
    };
  }, [player]);

  const ensurePreview = () => {
    if (!song.previewUrl) {
      Alert.alert('No Preview Available', 'This song does not have a playable preview link.');
      return false;
    }
    return true;
  };

  const handlePlayPause = () => {
    if (!ensurePreview()) {
      return;
    }

    try {
      if (isPlaying) {
        player.pause();
      } else {
        player.play();
      }
    } catch (error) {
      console.error('Error toggling playback:', error);
      Alert.alert('Playback Error', 'Could not control playback.');
    }
  };

  const handleStop = async () => {
    try {
      if (status?.isLoaded) {
        player.pause();
        await player.seekTo(0);
      }
    } catch (error) {
      console.error('Error stopping playback:', error);
    }
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    Alert.alert(
      isFavorite ? 'Removed' : 'Added',
      `${isFavorite ? 'Removed from' : 'Added to'} Favorites`
    );
  };

  return (
    <View style={styles.container}>
      {/* Album Art */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: song.image }}
          style={styles.image}
        />
      </View>

      {/* Song Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{song.name}</Text>
        <Text style={styles.artist}>{song.artist}</Text>
        <Text style={styles.album}>{song.album}</Text>
      </View>

      {/* Playback Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${durationMillis ? Math.min((positionMillis / durationMillis) * 100, 100) : 0}%`,
              },
            ]}
          />
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.time}>{formatDuration(positionMillis)}</Text>
          <Text style={styles.time}>{formatDuration(durationMillis || song.duration || 0)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton} onPress={handleStop}>
          <Text style={styles.controlButtonText}>⏹</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.playButton,
            isPlaying && styles.playButtonActive,
            (!song.previewUrl || isLoading) && styles.playButtonDisabled,
          ]}
          onPress={handlePlayPause}
          disabled={!song.previewUrl || isLoading}
        >
          <Text style={styles.playButtonText}>
            {isLoading ? '…' : isPlaying ? '⏸' : '▶'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, isFavorite && styles.favoriteActive]}
          onPress={handleFavorite}
        >
          <Text style={styles.controlButtonText}>♡</Text>
        </TouchableOpacity>
      </View>

      {/* Alternative Actions */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>← Back to Search</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 20,
    justifyContent: 'space-around',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    backgroundColor: '#ddd',
  },
  infoContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 8,
  },
  artist: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  album: {
    fontSize: 12,
    color: '#999',
  },
  progressContainer: {
    marginVertical: 20,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    width: '0%',
    backgroundColor: '#1DB954',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    marginVertical: 30,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 24,
    color: '#333',
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButtonActive: {
    backgroundColor: '#1ed760',
  },
  playButtonDisabled: {
    opacity: 0.7,
  },
  playButtonText: {
    fontSize: 28,
    color: '#fff',
  },
  favoriteActive: {
    backgroundColor: '#ffb3ba',
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  backButtonText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default PlayerScreen;

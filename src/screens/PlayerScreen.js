import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

const PlayerScreen = ({ route, navigation }) => {
  const { song } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handlePlayPause = () => {
    if (song.previewUrl) {
      setIsPlaying(!isPlaying);
      Alert.alert(
        isPlaying ? 'Paused' : 'Playing',
        `${isPlaying ? 'Paused' : 'Now playing'}: ${song.name}`
      );
    } else {
      Alert.alert('No Preview Available', 'This song does not have a preview available');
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

      {/* Playback Progress (Mock) */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.time}>0:00</Text>
          <Text style={styles.time}>{formatDuration(song.duration)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlButtonText}>↻</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.playButton, isPlaying && styles.playButtonActive]}
          onPress={handlePlayPause}
        >
          <Text style={styles.playButtonText}>
            {isPlaying ? '⏸' : '▶'}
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

import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';

export default function Player() {
  const [liked, setLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(45);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/album.jpg')}
        style={styles.albumArt}
        accessibilityLabel="Capa do álbum 'Luan City 2.0' de Luan Santana"
      />
      <Text style={styles.songTitle} allowFontScaling={true}>Coração Cigano</Text>
      <Text style={styles.artist} allowFontScaling={true}>Luan Santana</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={100}
        value={progress}
        onValueChange={setProgress}
        accessibilityLabel="Progresso da música"
        accessibilityValue={{ now: progress, min: 0, max: 100, text: `${progress}%` }}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#555"
        thumbTintColor="#1DB954"
      />
      <View style={styles.controls}>
        <TouchableOpacity accessibilityLabel="Faixa anterior" style={styles.touch}>
          <Ionicons name="play-skip-back" size={36} color="#FFF" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setIsPlaying(!isPlaying)}
          accessibilityLabel={isPlaying ? "Pausar" : "Reproduzir"}
          style={styles.touch}
        >
          <Ionicons name={isPlaying ? "pause-circle" : "play-circle"} size={64} color="#1DB954" />
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="Próxima faixa" style={styles.touch}>
          <Ionicons name="play-skip-forward" size={36} color="#FFF" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        onPress={() => setLiked(!liked)}
        accessibilityLabel={liked ? "Gostei" : "Gostar"}
        style={styles.touch}
      >
        <Ionicons name={liked ? "heart" : "heart-outline"} size={36} color={liked ? "#FF4C4C" : "#FFF"} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
    padding: 20,
  },
  albumArt: {
    width: 250,
    height: 250,
    borderRadius: 16,
    marginBottom: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  artist: {
    fontSize: 18,
    color: '#CCC',
    marginBottom: 20,
    textAlign: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
    marginVertical: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '80%',
    marginVertical: 20,
  },
  touch: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

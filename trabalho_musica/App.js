import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import Player from './components/Player';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#121212' }}>
      <StatusBar barStyle="light-content" />
      <Player />
    </SafeAreaView>
  );
}

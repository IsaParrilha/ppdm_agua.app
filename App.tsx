import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Video, ResizeMode } from 'expo-av';      

export default function App() {
  const [agua, setAgua] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  return (
    <View style={[
      styles.container,
      darkMode ? styles.darkContainer : styles.lightContainer
    ]}>
      
      <Video
        style={styles.video}
        source={require('./assets/e943db4e20fd5074262 10291322ca322.mp4')} 
        useNativeControls
        resizeMode={ResizeMode.CONTAIN}
        isLooping
      />

      <Text style={[
        styles.titulo,
        darkMode ? styles.darkText : styles.lightText
      ]}>
        {agua} ml
      </Text>

      <Button title="Beber agua" onPress={adicionarAgua} />  
      <Button title='Remover Agua' onPress={removerAgua} />  
      <Button title='Trocar Tema' onPress={() => setDarkMode(!darkMode)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', 
    gap: 20,
  }, 
  video: {
    width: 320,
    height: 180,
    borderRadius: 10,
    backgroundColor: '#000',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  lightContainer: {
    backgroundColor: '#ffffff',
  },
  darkContainer: {
    backgroundColor: '#ff049f'
  }, 
  darkText: {
    color: '#000000', 
  }, 
  lightText: {
    color: '#ffaeef',
  }
});
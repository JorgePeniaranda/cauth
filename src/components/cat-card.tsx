import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ICatDTO } from '../types/cat';

export function CatCard({ cat }: { cat: ICatDTO }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: cat.url }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    margin: 16,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  image: {
    borderRadius: 16,
    height: 200,
    width: '100%',
  },
});

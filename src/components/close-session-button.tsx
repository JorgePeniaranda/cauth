import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export function CloseSessionButton() {
  return (
    <TouchableOpacity onPress={() => console.log('🚪')}>
      <Text style={styles.button}>Cerrar sesion</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginRight: 10,
  },
});

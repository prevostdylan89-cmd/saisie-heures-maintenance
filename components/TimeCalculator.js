import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function TimeCalculator({ duration, setDuration }) {
  return (
    <View>
      <Text style={styles.label}>Durée (heures)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 1.5"
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    color: '#555'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16
  }
});
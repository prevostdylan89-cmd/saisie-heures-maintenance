import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ current, goal }) {
  const percent = Math.min((current / goal) * 100, 100);
  
  return (
    <View>
      <Text style={styles.total}>
        {current.toFixed(1)}h / {goal}h
      </Text>
      <View style={styles.container}>
        <View style={[styles.bar, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.percent}>{percent.toFixed(0)}% atteint</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 30,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    overflow: 'hidden',
    marginVertical: 10
  },
  bar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 15
  },
  total: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#007AFF'
  },
  percent: {
    textAlign: 'center',
    color: '#666'
  }
});
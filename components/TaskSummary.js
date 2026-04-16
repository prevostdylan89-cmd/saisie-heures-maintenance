import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskSummary({ entries }) {
  const summary = entries.reduce((acc, entry) => {
    acc[entry.task] = (acc[entry.task] || 0) + entry.duration;
    return acc;
  }, {});

  if (Object.keys(summary).length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>Aucune tâche saisie</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {Object.entries(summary).map(([task, hours]) => (
        <View key={task} style={styles.item}>
          <Text style={styles.task}>{task}</Text>
          <Text style={styles.hours}>{hours.toFixed(1)}h</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  task: {
    fontSize: 16,
    fontWeight: '500'
  },
  hours: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 20
  }
});
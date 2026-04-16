import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  FlatList
} from 'react-native';

export default function TaskInput({ tasks, onAddTask, onSelectTask }) {
  const [input, setInput] = useState('');
  const [filtered, setFiltered] = useState([]);

  const handleChange = (text) => {
    setInput(text);
    if (text.length > 0) {
      const filteredTasks = tasks.filter(task =>
        task.toLowerCase().includes(text.toLowerCase())
      );
      setFiltered(filteredTasks);
    } else {
      setFiltered([]);
    }
  };

  const handleSelect = (task) => {
    setInput(task);
    setFiltered([]);
    onSelectTask(task);
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Tâche..."
        value={input}
        onChangeText={handleChange}
      />
      {filtered.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleSelect(item)} style={styles.item}>
              <Text>{item}</Text>
            </TouchableOpacity>
          )}
          style={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10
  },
  list: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    maxHeight: 150
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  }
});
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import { loadTasks, saveTasks, loadEntries, saveEntries } from '../utils/storage';
import { defaultTasks } from '../data/tasks';

export default function HomeScreen() {
  const [tasks, setTasks] = useState(defaultTasks);
  const [selectedTask, setSelectedTask] = useState('');
  const [newTask, setNewTask] = useState('');
  const [duration, setDuration] = useState('');
  const [entries, setEntries] = useState([]);
  const [showNewTaskInput, setShowNewTaskInput] = useState(false);
  const [filteredTasks, setFilteredTasks] = useState([]);

  // Objectif journalier (8h par défaut)
  const dailyGoal = 8;

  // Charger les données au démarrage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const savedTasks = await loadTasks();
    const savedEntries = await loadEntries();
    
    if (savedTasks) setTasks(savedTasks);
    if (savedEntries) setEntries(savedEntries);
  };

  // Sauvegarder les tâches quand elles changent
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Sauvegarder les entrées quand elles changent
  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  // Filtrer les tâches pour l'autocomplétion
  const handleTaskChange = (text) => {
    setSelectedTask(text);
    if (text.length > 0) {
      const filtered = tasks.filter(task => 
        task.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredTasks(filtered);
    } else {
      setFilteredTasks([]);
    }
  };

  // Ajouter une nouvelle tâche
  const addNewTask = () => {
    if (newTask.trim() && !tasks.includes(newTask.trim())) {
      setTasks([...tasks, newTask.trim()]);
      setSelectedTask(newTask.trim());
      setNewTask('');
      setShowNewTaskInput(false);
      Alert.alert('Succès', 'Nouvelle tâche ajoutée');
    }
  };

  // Ajouter une saisie
  const addEntry = () => {
    if (!selectedTask.trim()) {
      Alert.alert('Erreur', 'Veuillez sélectionner une tâche');
      return;
    }
    
    const hours = parseFloat(duration);
    if (isNaN(hours) || hours <= 0) {
      Alert.alert('Erreur', 'Veuillez entrer une durée valide (ex: 1.5)');
      return;
    }

    const newEntry = {
      id: Date.now(),
      task: selectedTask,
      duration: hours,
      timestamp: new Date().toISOString()
    };

    setEntries([...entries, newEntry]);
    setSelectedTask('');
    setDuration('');
    setFilteredTasks([]);
  };

  // Supprimer une saisie (glisser ou appui long)
  const deleteEntry = (id) => {
    Alert.alert(
      'Supprimer',
      'Voulez-vous supprimer cette saisie ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          onPress: () => setEntries(entries.filter(entry => entry.id !== id)),
          style: 'destructive'
        }
      ]
    );
  };

  // Calculer le total du jour
  const totalHours = entries.reduce((sum, entry) => sum + entry.duration, 0);
  
  // Calculer le résumé par tâche
  const taskSummary = entries.reduce((acc, entry) => {
    acc[entry.task] = (acc[entry.task] || 0) + entry.duration;
    return acc;
  }, {});

  // Pourcentage pour la barre de progression
  const progressPercent = Math.min((totalHours / dailyGoal) * 100, 100);

  return (
    <ScrollView style={styles.container}>
      {/* Section saisie */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nouvelle saisie</Text>
        
        {/* Champ tâche avec autocomplétion */}
        <Text style={styles.label}>Tâche *</Text>
        <TextInput
          style={styles.input}
          placeholder="Tapez une tâche (ex: Ponçage)"
          value={selectedTask}
          onChangeText={handleTaskChange}
        />
        
        {filteredTasks.length > 0 && (
          <View style={styles.autocompleteList}>
            {filteredTasks.map((task, index) => (
              <TouchableOpacity
                key={index}
                style={styles.autocompleteItem}
                onPress={() => {
                  setSelectedTask(task);
                  setFilteredTasks([]);
                }}
              >
                <Text style={styles.autocompleteText}>{task}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        
        {/* Champ durée */}
        <Text style={styles.label}>Durée (heures) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Exemple: 2.5"
          value={duration}
          onChangeText={setDuration}
          keyboardType="numeric"
        />
        
        <TouchableOpacity style={styles.button} onPress={addEntry}>
          <Text style={styles.buttonText}>+ Ajouter la saisie</Text>
        </TouchableOpacity>
        
        {/* Ajouter nouvelle tâche */}
        <TouchableOpacity onPress={() => setShowNewTaskInput(!showNewTaskInput)}>
          <Text style={styles.linkText}>+ Nouvelle tâche</Text>
        </TouchableOpacity>
        
        {showNewTaskInput && (
          <View style={styles.newTaskContainer}>
            <TextInput
              style={styles.input}
              placeholder="Nom de la nouvelle tâche"
              value={newTask}
              onChangeText={setNewTask}
            />
            <TouchableOpacity style={styles.smallButton} onPress={addNewTask}>
              <Text style={styles.buttonText}>Ajouter la tâche</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Barre de progression */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progression journalière</Text>
        <Text style={styles.totalHours}>
          {totalHours.toFixed(1)}h / {dailyGoal}h
        </Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progressPercent}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {progressPercent.toFixed(0)}% de l'objectif atteint
        </Text>
        {totalHours >= dailyGoal && (
          <Text style={styles.goalAchieved}>🎉 Objectif atteint ! 🎉</Text>
        )}
      </View>

      {/* Résumé par tâche */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Résumé par tâche</Text>
        {Object.entries(taskSummary).length === 0 ? (
          <Text style={styles.emptyText}>Aucune tâche saisie aujourd'hui</Text>
        ) : (
          Object.entries(taskSummary).map(([task, hours]) => (
            <View key={task} style={styles.summaryItem}>
              <Text style={styles.taskName}>{task}</Text>
              <Text style={styles.taskHours}>{hours.toFixed(1)}h</Text>
            </View>
          ))
        )}
      </View>

      {/* Liste des saisies récentes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saisies du jour</Text>
        {entries.length === 0 ? (
          <Text style={styles.emptyText}>Aucune saisie pour le moment</Text>
        ) : (
          entries.slice().reverse().map(entry => (
            <TouchableOpacity 
              key={entry.id} 
              style={styles.entryItem}
              onLongPress={() => deleteEntry(entry.id)}
              activeOpacity={0.7}
            >
              <View style={styles.entryInfo}>
                <Text style={styles.entryTask}>{entry.task}</Text>
                <Text style={styles.entryTime}>
                  {new Date(entry.timestamp).toLocaleTimeString()}
                </Text>
              </View>
              <View style={styles.entryRight}>
                <Text style={styles.entryDuration}>{entry.duration}h</Text>
                <Text style={styles.deleteHint}>(appui long pour supprimer)</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333'
  },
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
    fontSize: 16,
    backgroundColor: '#fff'
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5
  },
  smallButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  },
  linkText: {
    color: '#007AFF',
    marginTop: 10,
    textAlign: 'center',
    fontSize: 14
  },
  autocompleteList: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
    maxHeight: 150,
    backgroundColor: '#fff'
  },
  autocompleteItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  autocompleteText: {
    fontSize: 14
  },
  newTaskContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee'
  },
  progressBarContainer: {
    height: 30,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    overflow: 'hidden',
    marginVertical: 10
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 15
  },
  totalHours: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#007AFF'
  },
  progressText: {
    textAlign: 'center',
    marginTop: 5,
    color: '#666'
  },
  goalAchieved: {
    textAlign: 'center',
    marginTop: 10,
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 16
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  taskName: {
    fontSize: 16,
    fontWeight: '500'
  },
  taskHours: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  entryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  entryInfo: {
    flex: 1
  },
  entryTask: {
    fontSize: 16,
    fontWeight: '500'
  },
  entryTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2
  },
  entryRight: {
    alignItems: 'flex-end'
  },
  entryDuration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF'
  },
  deleteHint: {
    fontSize: 10,
    color: '#999',
    marginTop: 2
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 20
  }
});
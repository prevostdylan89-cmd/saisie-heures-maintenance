import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  TASKS: '@maintenance_tasks',
  ENTRIES: '@maintenance_entries'
};

// Sauvegarder les tâches
export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (error) {
    console.error('Erreur sauvegarde tâches:', error);
  }
};

// Charger les tâches
export const loadTasks = async () => {
  try {
    const tasks = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);
    return tasks ? JSON.parse(tasks) : null;
  } catch (error) {
    console.error('Erreur chargement tâches:', error);
    return null;
  }
};

// Sauvegarder les saisies
export const saveEntries = async (entries) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
  } catch (error) {
    console.error('Erreur sauvegarde entrées:', error);
  }
};

// Charger les saisies
export const loadEntries = async () => {
  try {
    const entries = await AsyncStorage.getItem(STORAGE_KEYS.ENTRIES);
    return entries ? JSON.parse(entries) : [];
  } catch (error) {
    console.error('Erreur chargement entrées:', error);
    return [];
  }
};
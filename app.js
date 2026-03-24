import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if(task.trim() !== '') {
      setTasks([...tasks, { key: Math.random().toString(), value: task, done: false }]);
      setTask('');
    }
  };

  const deleteTask = (key) => {
    setTasks(tasks.filter(item => item.key !== key));
  };

  const toggleDone = (key) => {
    setTasks(tasks.map(item => {
      if(item.key === key) return { ...item, done: !item.done };
      return item;
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do App ✅</Text>

      <TextInput
        placeholder="Enter task"
        style={styles.input}
        value={task}
        onChangeText={text => setTask(text)}
      />

      <Button title="Add Task" onPress={addTask} />

      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => toggleDone(item.key)}
            onLongPress={() => deleteTask(item.key)}
            style={[styles.taskItem, item.done && styles.doneTask]}
          >
            <Text style={item.done ? styles.doneText : null}>{item.value}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.info}>Tap to mark done ✅, long press to delete 🗑️</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 20, marginTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:5 },
  taskItem: { padding:10, marginVertical:5, backgroundColor:'#f2f2f2', borderRadius:5 },
  doneTask: { backgroundColor:'#d4edda' },
  doneText: { textDecorationLine:'line-through', color:'#555' },
  info: { marginTop: 10, fontSize:12, color:'#888' }
});
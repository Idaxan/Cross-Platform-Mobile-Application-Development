import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, View, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Text style={styles.Title}>To-Do</Text>
          <View style={styles.taskContainer}>
            <ScrollView>
              {tasks.map((item, index) => (
                <Text style={styles.task} key={index}>* {item}</Text>
              ))}
            </ScrollView>
          </View>
        </View>

            <TextInput
              style={styles.input}
              placeholder="New Task"
              value={task}
              onChangeText={setTask}
              onEndEditing={() => {
                setTasks(prev => [...prev, task]);
                setTask("");
              }}
            />

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  input:{
    borderWidth: 1,
    width: '70%',
    fontSize: 18,
    marginBottom: 20,
  },

  taskContainer: {
    maxHeight: '85%',
    paddingHorizontal: 15, 
    flex: 1,
  },

  Title: {
    fontSize: 36,
    fontWeight: 'bold',
    alignSelf: 'center',
  },

  task: {
    fontSize: 40,
    alignSelf: 'flex-start',
  },

  container: {
    flex: 1,
    backgroundColor: '#aaffaa',
  },
});

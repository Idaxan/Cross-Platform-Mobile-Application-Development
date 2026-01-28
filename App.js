import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from "react-native";
import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.contentContainer}>
            <Text style={styles.Title}>To-Do</Text>
            <FlatList
              data={tasks}
              keyExtractor={(item, index) => index}
              renderItem={({ item }) => (
                <Text style={styles.task}>* {item}</Text>
              )}
            />
          </View>
          <TextInput
            style={styles.input}
            placeholder="New Task"
            value={task}
            onChangeText={setTask}
            onEndEditing={() => {
              setTasks((prev) => [...prev, task]);
              setTask("");
            }}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    width: "70%",
    fontSize: 18,
  },

  taskContainer: {
    maxHeight: "85%",
    paddingHorizontal: 15,
    flex: 1,
  },

  Title: {
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
  },

  task: {
    fontSize: 40,
    alignSelf: "flex-start",
  },

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "space-between",
  },
  contentContainer: {
    maxHeight: "85%",
  },
});

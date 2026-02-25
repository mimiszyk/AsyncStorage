import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function FirstScreen({ navigation }) {

  const [surname, setSurname] = useState("");
  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");

  // Save data to AsyncStorage
  const saveData = async () => {
    if (!surname || !name || !birthdate) {
      Alert.alert("Error", "All the fields must be filled!");
      return;
    }

    try {
      const userData = { surname, name, birthdate };
      await AsyncStorage.setItem("userData", JSON.stringify(userData));
      Alert.alert("Done!", "Data saved");

      // Clear fields
      setSurname("");
      setName("");
      setBirthdate("");
    } catch (error) {
      Alert.alert("Error", "Failed to save data");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Surname</Text>
      <TextInput
        style={styles.input}
        value={surname}
        onChangeText={setSurname}
        placeholder="Type here..."
        placeholderTextColor="#555"
      />

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Type here..."
        placeholderTextColor="#555"
      />

      <Text style={styles.label}>Birth Date</Text>
      <TextInput
        style={styles.input}
        value={birthdate}
        onChangeText={setBirthdate}
        placeholder="Type here..."
        placeholderTextColor="#555"
      />

      <TouchableOpacity style={styles.button} onPress={saveData}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity
  style={[styles.button, { marginTop: 15 }]}
  onPress={() => navigation.navigate("SecondScreen")}
>
  <Text style={styles.buttonText}>Review your data</Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADD8E6", // light blue background
    padding: 20,
    justifyContent: "center",
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#0000FF",
    backgroundColor: "#87CEFA", // lighter blue input
    color: "#000",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
  },
  button: {
    backgroundColor: "#FF69B4", // pink button
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
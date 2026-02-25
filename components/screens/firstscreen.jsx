import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';

export default function FirstScreen({ navigation }) {

  const newdb = useSQLiteContext();

  const [surname, setSurname] = useState('');
  const [name, setName] = useState('');
  const [birthdate, setBirthdate] = useState('');

  useEffect(() => {
    const createTable = async () => {
      await newdb.execAsync(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          surname TEXT NOT NULL,
          name TEXT NOT NULL,
          birthdate TEXT NOT NULL
        );
      `);
    };

    createTable();
  }, []);

  const saveData = async () => {

    if (!surname || !name || !birthdate) {
      Alert.alert("Error", "All the fields must be filled!");
      return;
    }

    await newdb.runAsync(
      'INSERT INTO users (surname, name, birthdate) VALUES (?, ?, ?)',
      surname,
      name,
      birthdate
    );

    Alert.alert("Done!", "Data saved");

    setSurname('');
    setName('');
    setBirthdate('');
  };

  return (
    <View style={styles.container}>

      <Text>Surname</Text>
      <TextInput
        style={styles.input}
        value={surname}
        onChangeText={setSurname}
      />

      <Text>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text>Birth date</Text>
      <TextInput
        style={styles.input}
        value={birthdate}
        onChangeText={setBirthdate}
        placeholder="DD-MM-YYYY"
      />

      <Button title="Save" onPress={saveData} />

      <View style={{ marginTop: 20 }}>
        <Button 
          title="Review your data"
          onPress={() => navigation.navigate("SecondScreen")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  input: {
    borderWidth: 1,
    marginBottom: 15,
    padding: 8
  }
});
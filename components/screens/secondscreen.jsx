import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SecondScreen() {

  const [data, setData] = useState(null);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('userData');
      if (jsonValue === null) {
        Alert.alert("Information", "No data found");
        setData(null);
      } else {
        setData(JSON.parse(jsonValue));
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load data");
    }
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity style={styles.button} onPress={loadData}>
        <Text style={styles.buttonText}>Download data</Text>
      </TouchableOpacity>

      {data && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.dataText}>
            {data.surname} {data.name} ({data.birthdate})
          </Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADD8E6", // light blue background
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: "#FF69B4", // pink button
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  dataText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
});
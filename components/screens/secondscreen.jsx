import React, { useState } from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';

export default function SecondScreen() {

  const newdb = useSQLiteContext();
  const [data, setData] = useState([]);

  const loadData = async () => {

    const result = await newdb.getAllAsync('SELECT * FROM users');

    if (result.length === 0) {
      Alert.alert("Informations", "No data found");
    } else {
      setData(result);
    }
  };

  return (
    <View style={styles.container}>

      <Button title="Download data" onPress={loadData} />

      <View style={{ marginTop: 20 }}>
        {data.map((item) => (
          <Text key={item.id}>
            {item.surname} {item.name} ({item.birthdate})
          </Text>
        ))}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  }
});
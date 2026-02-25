import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SQLiteProvider } from 'expo-sqlite';

import FirstScreen from './components/screens/firstscreen';
import SecondScreen from './components/screens/secondscreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName="db">
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen 
              name="FirstScreen" 
              component={FirstScreen}
              options={{ title: "Input data" }}
            />
            <Stack.Screen 
              name="SecondScreen" 
              component={SecondScreen}
              options={{ title: "Review your data" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import ProductScreen from './src/screens/ProductScreen';
import AddProduct from './src/screens/AddProduct';
import ProductDetails from './src/screens/ProductDetails';
import { NavigationContainer } from '@react-navigation/native';
import StudentScreen from './src/screens/StudentScreen';
import EditStudent from './src/screens/EditStudent';
import AddStudent from './src/screens/AddStudent';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Product"
        component={ProductScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="AddProduct" component={AddProduct} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen
        name="Student List"
        component={StudentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Add Student" component={AddStudent} />
      <Stack.Screen name="Edit Student" component={EditStudent} />
    </Stack.Navigator>
  );
};
function App() {
  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <RootStack />
      </SafeAreaProvider>
    </NavigationContainer>
  );
}

export default App;

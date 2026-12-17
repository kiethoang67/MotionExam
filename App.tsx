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
} from 'react-native-safe-area-context';
import ProductScreen from './android/src/screens/ProductScreen';
import AddProduct from './android/src/screens/AddProduct';
import ProductDetails from './android/src/screens/ProductDetails';
import { NavigationContainer } from '@react-navigation/native';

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
        options={{ headerShown: false }}
      />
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

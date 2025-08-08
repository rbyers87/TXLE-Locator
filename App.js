import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import { LocationProvider } from './src/context/LocationContext';
import { JurisdictionProvider } from './src/context/JurisdictionContext';

const Stack = createStackNavigator();

export default function App() {
  return (
    <LocationProvider>
      <JurisdictionProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#004080',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen 
              name="Home" 
              component={HomeScreen}
              options={{
                title: 'TX Law Enforcement Lookup',
                headerTitleAlign: 'center',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </JurisdictionProvider>
    </LocationProvider>
  );
}
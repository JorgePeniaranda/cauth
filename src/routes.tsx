import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { AppStackNavegation } from './navegation/stack';

export function RouterComponent() {
  return (
    <NavigationContainer>
      <AppStackNavegation />
    </NavigationContainer>
  );
}

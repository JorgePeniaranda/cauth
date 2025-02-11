import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { CloseSessionButton } from '../components/close-session-button';
import { FeedScreen } from '../screens/feed';

const Stack = createStackNavigator();

export function AppStackNavegation() {
  return (
    <Stack.Navigator initialRouteName="Feed" screenOptions={{
      headerTitle: 'Feed',
      headerRight: CloseSessionButton,
    }}>
      <Stack.Screen name="Feed" component={FeedScreen} />
    </Stack.Navigator>
  );
}


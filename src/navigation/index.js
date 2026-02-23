import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from '@navigation/RootStack';

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
};

export default RootNavigator;

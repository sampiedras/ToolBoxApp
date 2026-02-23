import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import LoginScreen from '@screens/LoginScreen';
import SplashScreen from '@screens/SplashScreen';
import PlayerScreen from '@screens/PlayerScreen';
import MainTabs from '@navigation/BottomTabs';

const Stack = createStackNavigator();

const RootStack = () => {
  const { isAuthenticated, isSplash } = useSelector((state) => state.auth);

  if (isSplash) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{
              presentation: 'modal',
              headerShown: false,
            }}
          />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};

export default RootStack;

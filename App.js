/* eslint-disable prettier/prettier */
import React from 'react';
import {Provider} from 'react-redux';
import {store} from './src/configureStore';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {SystemBars} from 'react-native-edge-to-edge';
import {AnyInformationRoutes} from './src/routes';

const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SystemBars style="auto" />
        <NavigationContainer>
          <AnyInformationRoutes />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;

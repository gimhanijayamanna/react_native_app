/**
 * Sportify - Sports Information App
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { RootNavigator } from './src/navigation/RootNavigator';
import { Loading } from './src/components';
import { ThemeProvider } from './src/context/ThemeContext';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading />} persistor={persistor}>
        <ThemeProvider>
          <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
          <RootNavigator />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;

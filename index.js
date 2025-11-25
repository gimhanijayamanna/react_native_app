/**
 * @format
 */

import { AppRegistry, LogBox } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Disable all yellow box warnings and dev notifications
LogBox.ignoreAllLogs(true);

AppRegistry.registerComponent(appName, () => App);

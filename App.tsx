// Only import react-native-gesture-handler on native platforms
import 'react-native-gesture-handler';
import React from 'react'
import { PaperProvider} from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { StackNavigator } from './src/navigator/StackNavigator';


const App = () => {
  return (
    
    <PaperProvider>
      <NavigationContainer>
        <StackNavigator/>
      </NavigationContainer>
    </PaperProvider>        
  );
};

export default App;
import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import React, { JSX, useEffect, useState } from "react";
import { HomeScreen } from "../screens/HomeScreen/HomeScreen";
import { auth } from "../config/firebaseConfig";
import { onAuthStateChanged } from "@firebase/auth";
import { View } from 'react-native';
import { ActivityIndicator } from "react-native-paper";
import { styles } from "../theme/styles";
import { DetailMessageSreen } from "../screens/HomeScreen/DetailMessageSreen";
import { StartScreen } from "../screens/StartScreen";

//interface - routes screen
interface Routes {
  name: string;
  screen: React.ComponentType<any>; //Component de React
  headerShown?: boolean;
  title?: string; 
}

//arreglo rutas 
const routes: Routes[] = [
  { name: 'LoginScreen', screen: LoginScreen },
  { name: 'RegisterScreen', screen: RegisterScreen },
  { name: 'HomeScreen', screen: HomeScreen },
  { name: "StartScreen", screen: StartScreen},
  { 
    name: 'DetailScreen', 
    screen: DetailMessageSreen, 
    headerShown: true, 
    title: 'Resumen Puntajes'
  },
];

const Stack = createStackNavigator();

export const StackNavigator = () => {
  //hook useState: verificar si está autenticado
  const [isAuth, setIsAuth] = useState<boolean>(false);

  //hook useState: manipular la carga del activityIndicator
  const [isLoading, setfIsLoading] = useState<boolean>(false);
    
  //hook useEffect: validar el estado de autenticación
  useEffect(() => {
    setfIsLoading(true);
    onAuthStateChanged(auth, (user) => {
      //Validar si el usuario está autenticado
      if (user) {
        //console.log(user);
        setIsAuth(true);
      }
      setfIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return (
      <View style={styles.root}>
        <ActivityIndicator animating size={40} />
      </View>
    );
  }
  return (
    <Stack.Navigator
      initialRouteName={isAuth ? "HomeScreen" : "StartScreen"}
    >
      {routes.map((item, index) => (
        <Stack.Screen
          key={index}
          name={item.name}
          component={item.screen}
          options={{
            headerShown: item.headerShown ?? false,
            title: item.title,
          }}
        />
      ))}
    </Stack.Navigator>
  );
};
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

//interface - routes screen
interface Routes {
  name: string;
  screen: React.ComponentType<any>; //Component de React
}

//arreglo rutas - usuario no auntenticado
const routesNoAuth: Routes[] = [
  { name: "LoginScreen", screen: LoginScreen },
  { name: "RegisterScreen", screen: RegisterScreen },
];

//arreglo rutas - usuario autenticado
const routesAuth: Routes[] = [
  { name: "HomeScreen", screen: HomeScreen }];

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

  return (
    <>
    {
        isLoading ? (
        <View style={styles.root}>
             <ActivityIndicator 
             animating={true} 
             size={40}/>
        </View>
    ) : (
        
    <Stack.Navigator>
      { 
        !isAuth 
        ?
        routesNoAuth.map((item, index) => (
            <Stack.Screen
                key={index}
                name={item.name}
                options={{ headerShown: false }}
                component={item.screen} />        
      ))
      :
      routesAuth.map((item, index) => (
            <Stack.Screen
                key={index}
                name={item.name}
                options={{ headerShown: false }}
                component={item.screen} />        
      ))
    }
    </Stack.Navigator>
    )}
    </>
  );
};

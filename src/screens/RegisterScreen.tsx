import React, { useState } from "react";
import { View } from "react-native";
import { Button, Snackbar, Text, TextInput } from "react-native-paper";
import { styles } from '../theme/styles';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebaseConfig";
import { CommonActions, useNavigation } from "@react-navigation/native";

//interface -formulario registro
interface FormRegister {
  email: string;
  password: string;
}

//interface - mensaje snackbar
interface ShowMessage{
  visible: boolean;
  message: string;
  color: string
}

export const RegisterScreen = () => {
  //hook state para cambiar el estado del formulario
  const [formRegister, setFormRegister] = useState<FormRegister>({
    email: "",
    password: "",
  });

  //hook useNavigation: navegar de un screen a otro
  const navigation = useNavigation();


  //hook useState: manipular el snackbar
  const [showMessage, setShowMessage] = useState<ShowMessage>({
    visible: false,
    message: "",   
    color: "#fff"
  });

   //hook useState: manipular información password (ocultar, mostrar)
    const [hiddenPassword, setHiddenPassword] = useState(true);

  //función para actualizar los valores del formulario
  const handleSetValues = (key: string, value: string) => {
    //Operador ...-> sacar una copia objeto o arreglo
    setFormRegister({ ...formRegister, [key]: value });
  };

  //Función registrar nuevos usuarios
  const handleRegisterUser = async () => {
    //Validamos que los campos se hayan llenado
    if (!formRegister.email || !formRegister.password) {
      setShowMessage({
        visible: true,
        message: "Completa todos los campos",
        color: "#303378"
      });
      return;
    }
    //console.log(formRegister);
    try {
      const response = await createUserWithEmailAndPassword (
        auth,
        formRegister.email,
        formRegister.password
      );
      //console.log(response);
      setShowMessage({
        visible: true,
        message: "Registro Exitoso!",
        color: "#303378"
      });

    } catch (ex) {
      console.log(ex);
      setShowMessage({
        visible: true,
        message: "Error en tu registro, intenta nuevamente! ",
        color: "#F59C27"
      });
    }
  };

  return (
    <View style={styles.root}>
      <Text style={styles.texts}>Regístrate</Text>
      <TextInput
        label="Correo"
        mode="outlined"
        placeholder="Escribe tu correo"
        keyboardType="email-address"
        value={formRegister.email}
        onChangeText={(Value) => handleSetValues("email", Value)}
        style={styles.imputs}
      />
      <TextInput
        label="Contraseña"
        mode="outlined"
        placeholder="Escribe tu contraseña"
        secureTextEntry = {hiddenPassword}
        right={<TextInput.Icon icon="eye" onPress={() => setHiddenPassword(!hiddenPassword)}/>}
        value={formRegister.password}
        onChangeText={(Value) => handleSetValues("password", Value)}
        style={styles.imputs}
      />
      <Button
        mode="contained"
        onPress={handleRegisterUser}
        style={styles.buttons}
      >
        Registrar
      </Button>
      <Snackbar
        visible={showMessage.visible}
        onDismiss={() => setShowMessage({...showMessage, visible: false} )}
        style={{ backgroundColor: showMessage.color }}>      
        {showMessage.message}
      </Snackbar>
      <Text
      style ={styles.textRedirect}
      onPress={() => navigation.dispatch(CommonActions.navigate({name:'LoginScreen'}))}>
        Ya estas registrado? Inicia sesión
        </Text>
    </View>
  );
};

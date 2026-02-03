import React, { useState } from "react";
import { View } from "react-native";
import { Button, Snackbar, Text, TextInput } from "react-native-paper";
import { styles } from "../theme/styles";
import { signInWithEmailAndPassword } from "@react-native-firebase/app/lib/internal/web/firebaseAuth";
import { auth } from "../config/firebaseConfig";
import { CommonActions, useNavigation } from "@react-navigation/native";

//interface - formulario login
interface FormLogin {
  email: string;
  password: string;
}

//interface - mensaje snackbar
interface ShowMessage {
  visible: boolean;
  message: string;
  color: string;
}

export const LoginScreen = () => {
  //hook useState: cambiar el estado del formulario del login
  const [formLogin, setFormLogin] = useState<FormLogin>({
    email: "",
    password: "",
  });

  //hook navigation: navegar de un screen a otro
  const navigation = useNavigation();

  //hook useState: manipular el snackbar
  const [showMessage, setShowMessage] = useState<ShowMessage>({
    visible: false,
    message: "",
    color: "#fff",
  });

  //hook useState: manipular información password (ocultar, mostrar)
  const [hiddenPassword, setHiddenPassword] = useState(true);

  // función para actualizar el formulario
  const handleSetValues = (key: string, value: string) => {
    setFormLogin({ ...formLogin, [key]: value });
  };

  //función permitir inicio de sesión
  const handleLoginUser = async () => {
    if (!formLogin.email || !formLogin.password) {
      setShowMessage({
        visible: true,
        message: "Completa todos los campos",
        color: "#303378",
      });
      return;
    }
    //console.log(formLogin);
    try {
      const response = await signInWithEmailAndPassword(
        auth,
        formLogin.email,
        formLogin.password,
      );
      navigation.dispatch(CommonActions.navigate({ name: "HomeScreen" }));
      //console.log(response);
    } catch (ex) {
      console.log(ex);
      setShowMessage({
        visible: true,
        message: "Usuario y/o constraseña inválida!",
        color: "#F59C27",
      });
    }
  };

  return (
    <View style={styles.root}>
      <Text style={styles.texts}>Inicia Sesión</Text>
      <TextInput
        label="Correo"
        mode="outlined"
        placeholder="Escribe tu correo"
        keyboardType="email-address"
        value={formLogin.email}
        onChangeText={(value) => handleSetValues("email", value)}
        style={styles.imputs}
      />
      <TextInput
        label="Contraseña"
        mode="outlined"
        placeholder="Escribe tu contraseña"
        secureTextEntry={hiddenPassword}
        right={
          <TextInput.Icon
            icon="eye"
            onPress={() => setHiddenPassword(!hiddenPassword)}
          />
        }
        onChangeText={(value) => handleSetValues("password", value)}
        style={styles.imputs}
      />
      <Button mode="contained" onPress={handleLoginUser} style={styles.buttons}>
        Ingresar
      </Button>
      <Snackbar
        visible={showMessage.visible}
        onDismiss={() => setShowMessage({ ...showMessage, visible: false })}
        style={{ backgroundColor: showMessage.color }}
      >
        {showMessage.message}
      </Snackbar>
      <Text
        style={styles.textRedirect}
        onPress={() =>
          navigation.dispatch(
            CommonActions.navigate({ name: "RegisterScreen" }),
          )
        }
      >
        Aún no tienes cuenta? Crea una ahora!
      </Text>
    </View>
  );
};

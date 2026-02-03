import React, { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import {
  Avatar,
  Button,
  Divider,
  FAB,
  IconButton,
  Modal,
  Portal,
  Text,
  TextInput,
} from "react-native-paper";
import { styles } from "../../theme/styles";
import { auth, dbRealTime } from "../../config/firebaseConfig";
import firebase, { User, signOut, updateProfile } from "@firebase/auth";
import { MessageCardComponent } from "./components/MessageCardComponent";
import { NewMessageComponent } from "./components/NewMessageComponent";
import { onValue, ref, set } from "firebase/database";
import { CommonActions, useNavigation } from "@react-navigation/native";

//interface - usuario autenticado
interface FormUser {
  name: string;
}
//interface - message
export interface Message {
  id: string;
  to: string;
  score: string;
  game: string;
}

export const HomeScreen = () => {
  //hook navigation: navegar entre pantallas
  const navigation = useNavigation();

  //hook useState: capturar la data del usuario autenticado
  const [userAuth, setUserAuth] = useState<firebase.User | null>(null);

  //hook useState: cambiar el estado del formulario
  const [formUser, setFormUser] = useState<FormUser>({
    name: "",
  });

  //hook useState: arreglo con lista de mensajes
  const [messages, setMessages] = useState<Message[]>([]);

  //hook useState: manipular el modal del perfil
  const [showModalProfile, setShowModalProfile] = useState<boolean>(false);

  //hook useState: manipular el modal del nuevo mensaje
  const [showModalMessage, setShowModalMessage] = useState<boolean>(false);

  //hook useState: verifica la data de autenticación
  useEffect(() => {
    //captura de la data del usuario autenticado
    //console.log(auth.currentUser);
    setUserAuth(auth.currentUser);
    setFormUser({ name: auth.currentUser?.displayName ?? "" });
    //llamar función para listar mensajes
    getAllScores();
  }, []);

  //función actualizar los valores del formulario
  const handleSetValues = (key: string, value: string) => {
    setFormUser({ ...formUser, [key]: value });
  };
  //función para actualizar datos del usuario
  const handleUpdateUser = async () => {
    await updateProfile(userAuth!, {
      displayName: formUser.name,
    });

    //cerrar modal profile
    setShowModalProfile(false);
  };

  //función para la obtención del score
  const getAllScores = () => {
    //1.crear referencia a la BDD - ruta de la tabla con la que se va a trabajar
    const dbRef = ref(dbRealTime, "scores/" + auth.currentUser?.uid);
    //2.obtener la data de la base de datos
    onValue(dbRef, (snapshot) => {
      //3.formatear la data obtenida
      const data = snapshot.val();
      //validar si existe la data para lograr acceder a los valores
      if (!data) return;
      //4.obtener las keys de la data
      const getKeys = Object.keys(data);
      //5.crear un arreglo para almacenar cada score de la tabla
      const listMessage: Message[] = [];
      //6.recorrer cada key para acceder a la data almacenada
      getKeys.forEach((key) => {
        const value = { ...data[key], id: key };
        //7.agregar en el arreglo
        listMessage.push(value);
      });
      //8.cambiar los datos del arreglo useState mensajes
      setMessages(listMessage);
    });
  };

  //función cerrar sesión
  const handleSignOut = async () => {
    await signOut(auth);
    //redirección a iniciar sesión
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "LoginScreen" }],
      }),
    );
    setShowModalProfile(false);
  };

  return (
    <>
      <View style={styles.rootHome}>
        <View style={styles.header}>
          <Avatar.Text size={50} label="VJ" />
          <View>
            <Text variant="bodyLarge" style={{ fontWeight: "bold" }}>
              Bienvenido(a)
            </Text>
            <Text variant="labelLarge">{userAuth?.displayName}</Text>
          </View>
          <View style={styles.icon}>
            <IconButton
              icon="account-edit"
              mode="contained"
              size={30}
              onPress={() => setShowModalProfile(true)}
            />
          </View>
        </View>
        <View>
          <FlatList
            data={messages}
            renderItem={({ item }) => <MessageCardComponent message={item} />}
            keyExtractor={(item) => item.id}
          />
        </View>
      </View>
      <Portal>
        <Modal visible={showModalProfile} contentContainerStyle={styles.modal}>
          <View style={styles.header}>
            <Text variant="titleLarge">Mi perfil</Text>
            <View style={styles.icon}>
              <IconButton
                icon="close-circle-outline"
                size={30}
                onPress={() => setShowModalProfile(false)}
              />
            </View>
          </View>
          <Divider />
          <TextInput
            mode="outlined"
            label="Nombre"
            value={formUser.name}
            onChangeText={(value) => handleSetValues("name", value)}
          />
          <TextInput
            mode="outlined"
            label="Correo"
            value={userAuth?.email!}
            disabled
          />
          <Button mode="contained" onPress={handleUpdateUser}>
            Actualizar
          </Button>
          <View style={styles.iconSingOut}>
            <IconButton
              icon="logout"
              mode="contained"
              size={25}
              onPress={handleSignOut}
            />
          </View>
        </Modal>
      </Portal>
      <FAB
        icon="plus"
        style={styles.fabMessage}
        onPress={() => setShowModalMessage(true)}
      />
      <NewMessageComponent
        showModalMessage={showModalMessage}
        setShowModalMessage={setShowModalMessage}
      />
    </>
  );
};

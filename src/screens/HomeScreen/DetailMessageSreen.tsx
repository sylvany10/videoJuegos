import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Button, Divider, Text, TextInput } from "react-native-paper";
import { styles } from "../../theme/styles";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Message } from "./HomeScreen";
import { ref, remove, update } from "firebase/database";
import { auth, dbRealTime } from "../../config/firebaseConfig";

export const DetailMessageSreen = () => {
  //hook navigation: navegar entre pantallas
  const navigation = useNavigation();

  //acceder a los datos de navegación
  const route = useRoute();
  //tomar parametros que se están enviando en la navegación
  //@ts-ignore
  const { message } = route.params;
  console.log(message);

  //console.log(message);

  //hook useState: cambiar el estado del formulario
  const [formEditMessage, setFormEditMessage] = useState<Message>({
    id: "",
    to: "",
    score: "",
    game: "",
  });

  //hook useEffect: cargar la data del mensaje en el formulario
  useEffect(() => {
    //set de la data del formulario recibido en el mensaje
    setFormEditMessage(message);
  }, []);

  //función para actualizar el formulario
  const handleSetValues = (key: string, value: string) => {
    setFormEditMessage({ ...formEditMessage, [key]: value });
  };

  //función para actualizar la data del mensaje
  const handleUpdateMessage = async () => {
    //1.crear referencia a la BDD - ruta de la tabla con la que se va a trabajar
    const dbRef = ref(
      dbRealTime,
      "scores/" + auth.currentUser?.uid + "/" + formEditMessage.id,
    );
    //2.actualizar la data de mensaje
    await update(dbRef, {
      game: formEditMessage.game,
      score: formEditMessage.score,
    });
    //3.volver al anterir screen
    navigation.goBack();
  };
  //función para eliminar la data del mensaje
  const handleDeleteMessage = async () => {
    //1.crear referencia a la BDD - ruta de la tabla con la que se va a trabajar
    const dbRef = ref(
      dbRealTime,
      "scores/" + auth.currentUser?.uid + "/" + formEditMessage.id,
    );
    //2.eliminar el mensaje
    await remove(dbRef);
    //3.volver al anterior screen
    navigation.goBack();
  };

  return (
    <View style={styles.rootDetail}>
      <View>
        <View style={styles.header}>
          <Text variant="bodyLarge" style={{ fontWeight: "bold" }}>
            Jugador:
          </Text>
          <TextInput value={formEditMessage.to} />
          <Divider />
        </View>
      </View>
      <View style={styles.header}>
        <Text variant="bodyLarge" style={{ fontWeight: "bold" }}>
          Score:
        </Text>
        <TextInput
          value={formEditMessage.score}
          onChangeText={(value) => handleSetValues("score", value)}
        />
        <Divider />
      </View>
      <View>
        <Text style={styles.textDetail}>Nombre del Juego: </Text>
        <TextInput
          value={formEditMessage.game}
          multiline={true}
          onChangeText={(value) => handleSetValues("game", value)}
        />
      </View>
      <Button mode="contained" icon="update" onPress={handleUpdateMessage}>
        Actualizar
      </Button>
      <Button mode="contained" icon="trash-can" onPress={handleDeleteMessage}>
        Eliminar
      </Button>
    </View>
  );
};

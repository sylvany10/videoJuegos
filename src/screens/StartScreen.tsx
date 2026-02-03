import { View, Text, TouchableOpacity, Button } from "react-native";
import { useFonts } from "expo-font";
import { styles } from "../theme/styles";
import { useEffect, useState } from "react";
import { Audio } from "expo-av";

export const StartScreen = ({ navigation }: any) => {
  const [loaded, error] = useFonts({
    Pixeles: require("../../assets/fonts/Pixel.otf"),
  });

  //sonido
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  async function playSound() {
    console.log("Loading Sound");
    const { sound } = await Audio.Sound.createAsync(
      require("../../assets/sounds/sonjgo.mp3"),
    );
    setSound(sound);

    console.log("Playing Sound");
    await sound.playAsync();
  }

  useEffect(() => {
    return sound
      ? () => {
          console.log("Unloading Sound");
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  if (!loaded) return null;

  return (
    <View style={styles.startContainer}>
      <Text style={styles.StartS}>JUEGOS LOCOS!</Text>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate("LoginScreen")}
      >
        <Text style={styles.startButtonText}>INGRESAR</Text>
      </TouchableOpacity>

      <View style={{ height: 20 }} />
      
      <Button title="Play Sound" onPress={playSound} />
    </View>
  );
};

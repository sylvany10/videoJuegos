import React from 'react';
import { View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { styles } from '../../../theme/styles';
import { Message } from '../HomeScreen';
import { CommonActions, useNavigation } from '@react-navigation/native';

//interface - props
interface Props {
    message: Message;
}

export const MessageCardComponent = ({ message }: Props) => {

    //hook useNavigation: navegación entre screens
    const navigation = useNavigation();

  return (
    <View style={styles.rootCard}>
        <View>
            <Text variant='labelLarge'>Jugador: {message.to}</Text>
            <Text variant='bodyMedium'>Score: {message.score}</Text>
            <Text variant='bodyMedium'>Juego: {message.game}</Text>
        </View>
        <View style={styles.icon}>
            <IconButton
                icon="email-open"
                size={25}
                onPress={() => navigation.dispatch(CommonActions.navigate({name:'DetailScreen', params: { message }}))}
            />
        </View>
    </View>
  )
}

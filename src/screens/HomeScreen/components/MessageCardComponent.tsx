import React from 'react';
import { View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { styles } from '../../../theme/styles';
import { Message } from '../HomeScreen';

//interface - props
interface Props {
    message: Message;
}

export const MessageCardComponent = ({ message }: Props) => {

  return (
    <View style={styles.rootCard}>
        <View>
            <Text variant='labelLarge'>Jugador: {message.to}</Text>
            <Text variant='bodyMedium'>Score: {message.score}</Text>
        </View>
        <View style={styles.icon}>
            <IconButton
                icon="email-open"
                size={25}
                onPress={() => console.log('Pressed')}
            />
        </View>
    </View>
  )
}

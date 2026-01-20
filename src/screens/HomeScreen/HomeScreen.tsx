import React from 'react'
import { View } from 'react-native'
import { Avatar, Text } from 'react-native-paper'

export const HomeScreen = () => {
  return (
    <View>
        <Avatar.Text size={50} label="VJ" />
        <View>
            <Text>Bienvenidos</Text>
        </View>
    </View>
  )
}

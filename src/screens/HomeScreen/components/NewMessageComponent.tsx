import React, { Dispatch, SetStateAction, useState } from 'react';
import { Button, Divider, IconButton, Modal, Portal, Text, TextInput } from 'react-native-paper';
import { styles } from '../../../theme/styles';
import { View } from 'react-native';
import { push, ref, set } from 'firebase/database';
import { dbRealTime } from '../../../config/firebaseConfig';


//interface - paso de props
interface Props{
    showModalMessage: boolean;
    setShowModalMessage: Dispatch<SetStateAction<boolean>>;
}

//interface - formulario mensaje
interface FormMessage{
    to: string;
    score: string;
    
}

export const NewMessageComponent = ({showModalMessage, setShowModalMessage}: Props) => {

    //hook useState: cambiar el estado del formulario
    const [formMessage, setFormMessage] = useState<FormMessage>({
        to: '',
        score: '',        
    });

    //función: cambiar los valores del formualario
    const handleSetValues = (key: string, value: string) => {
        setFormMessage({...formMessage,[key]: value})
    }

    //funcion agregar los nuevos mensajes
    const handleSaveMessage = async() =>{
        if(!formMessage.to || !formMessage.score){
            return;
        }
        //1.crear referencia a la BDD - ruta de la tabla con la que se va a trabajar
        const dbRef = ref(dbRealTime, 'scores');
        //2.creación de una colección que se irá agregando cada mensaje en la referencia de la BDD
        const saveMessage = push(dbRef);
        //3. Guardar los mensajes en Realtime Database
        try {
            await set(saveMessage, formMessage);
            //4. limpiar el formulario
            setFormMessage({
                score: '',
                to: ''
            });

        } catch (ex) {
            console.log(ex);
        }
        //cerrar modal
        setShowModalMessage(false);
    }

  return (
    <Portal>
        <Modal visible={showModalMessage} contentContainerStyle={styles.modal}>
            <View style={styles.header}>
                <Text variant='titleLarge'>Score Jugador</Text>
                    <View style={styles.icon}>
                     <IconButton 
                        icon="close-circle-outline"
                        size={35}/>
                    </View>
                </View>
                <Divider/>
                <TextInput
                    label='Jugador'
                    mode='outlined'
                    onChangeText={(value) => handleSetValues('to', value)}/>
                <TextInput
                    label='Score'
                    mode='outlined'
                    onChangeText={(value) => handleSetValues('score', value)}/>                      
                <Button mode='contained' onPress={handleSaveMessage}>Enviar</Button>          
        </Modal>
      </Portal>
  )
}

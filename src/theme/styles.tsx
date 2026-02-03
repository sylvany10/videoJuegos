import { StyleSheet } from "react-native";

export const styles=StyleSheet.create({
    root:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center',
        gap:3
    },
    imputs:{
        width: '90%'
    },
    texts:{
        fontSize: 25,
        fontWeight: 'bold'
    },
    buttons:{
        width: '30%',
        backgroundColor: '#7376BA'
    },
    textRedirect:{
        marginTop: 20,
        fontSize: 15,
        color: "#5322af",
        fontWeight: 'bold'
    },
    rootHome:{
        flex: 1,
        marginVertical: 55,
        marginHorizontal: 20        
    },
    header:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    icon:{
        flex: 1,
        alignItems: 'flex-end',
    },
    modal:{
        padding: 20,
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 10,
        gap: 6
    },
    rootCard:{
        flexDirection: 'row',
        padding: 20,
        alignItems: 'center'
    },
    fabMessage:{
        position: 'absolute',
        bottom: 15,
        right: 20   
    },
    rootDetail:{
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical:20,
        backgroundColor: '#fff',
        gap: 20
    },
    textDetail:{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10
    },
    iconSingOut:{
        marginTop:20,
        alignItems: 'center',        
    },
    StartS:{
        fontSize:55,
        fontFamily: 'Pixeles',
        color: '#0F0FD1',
       
    },
    startContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#7EC0DE',
},

startButton: {
  marginTop: 40,
  backgroundColor: '#06C4B3',
  paddingVertical: 14,
  paddingHorizontal: 36,
  borderRadius: 12,
},

startButtonText: {
  fontFamily: 'Pixeles',
  fontSize: 22,
  color: '#0F0FD1',
  textAlign: 'center',
},
});
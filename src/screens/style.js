import { StyleSheet } from "react-native";


const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems:"center",
        marginTop:150
        
        
    },
    textinput: {
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 5,
        borderColor:"white",
        backgroundColor: "#ffffff",
        borderWidth: 1.5,
        marginTop: 20,
        height: 40,
        shadowColor: "#00c9a7",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
        elevation: 4,
        paddingRight:10
    
        
    },
    button: {
        borderRadius: 25,
        borderColor: "white",
        borderWidth: 1,
        paddingVertical: 5,
        paddingHorizontal: 5,
        marginTop: 200,
        height:45
        
    },
    error: {
        marginBottom: 10,
        marginTop:20,
        color:"red"
    },
    match: {
        marginBottom: 10,
        marginTop:20,
        color:"green"
    }

    
})

export default style;


import { Text, TouchableOpacity, View } from 'react-native';
import style from './style'
import { TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';


const signIn = () => { 
  const [Email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState("");
  const [match, setmacth] = useState("");
  const [showPassword, setShowPassword] = useState(false);
   const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const handleSignUp=() => {
    if (password !== repeatPassword) {
      setError("Password does not match");
      return;
    
    }
    else if (

  !Email.includes("@") ||
  !Email.includes(".")||!Email.includes("com")
) {
  setError("Invalid Email");
  return;
    }
    
    setError("");
    setmacth("password match & email match");
    setEmail("");
setPassword("");
setRepeatPassword("");
  }
  useEffect(() => {
  if (repeatPassword.length === 0) {
    setError("");
    return;
  }

  if (password !== repeatPassword) {
    setError("Passwords do not match");
  } else {
    setError("");
  }
}, [password, repeatPassword,Email]);
  return (
    <View style={style.container}>
      <Text style={{fontSize:50 , color:"#057d86" ,fontWeight:"bold"}}>
        Sign Up
      </Text>
      <View style={{width:250,marginTop:30}}>
        <View >
          
          <TextInput placeholder='e-mail' style={style.textinput} keyboardType="email-address" onChangeText={(Email) => {
            setEmail(Email);
          }} value={ Email} />
        </View>
        <View style={{position:"relative",zIndex:1}}>
        <TextInput placeholder='password' style={[style.textinput,repeatPassword.length > 0 &&
      (password === repeatPassword
        ? { borderColor: "green" }
              : { borderColor: "red" }),]} secureTextEntry={!showPassword} onChangeText={(password) => {
          setPassword(password);
            }} />
          <TouchableOpacity style={{ position: "absolute", top: 27, right: 15,zIndex:2 }}
            onPress={() => {
              setShowPassword(!showPassword);
          }}>
            <Ionicons
      name={showPassword ? "eye-off" : "eye"}
      size={20}
      color="#057d86"
    />
          </TouchableOpacity>
          </View>
        <View style={{ position: "relative",zIndex:1 }}>
  <TextInput
    placeholder="repeat password"
    style={[
      style.textinput,
      repeatPassword.length > 0 &&
        (password === repeatPassword
          ? { borderColor: "green" }
          : { borderColor: "red" }),
    ]}
    secureTextEntry={!showRepeatPassword}
    onChangeText={(repeatPassword) => {
      setRepeatPassword(repeatPassword);
    }}
  />

  <TouchableOpacity
    style={{ position: "absolute", right: 15, top: 27,zIndex:2 }}
            onPress={() => setShowRepeatPassword(!showRepeatPassword)}
            
  >
    <Ionicons
      name={showRepeatPassword ? "eye-off" : "eye"}
      size={20}
      color="#057d86"
    />
  </TouchableOpacity>
        </View>
        

        {error ? <Text style={style.error}>{error}</Text> : null}
        {match ? <Text style={style.match}>{match}</Text> : null}

        
      </View>
      <TouchableOpacity  onPress={handleSignUp}>
        <LinearGradient colors={["#459ff9", "#06f1ca"]}
            start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
        style={style.button}
        >
          
        
        <View style={{width:230,alignItems:"center",justifyContent:"center"}}>
        <Text style={{fontSize:20,paddingTop:4,color:"white",fontWeight:"bold"}}>
          Sign Up
          </Text>
          </View>
          </LinearGradient>
      </TouchableOpacity>
      <View style={{marginTop:15}}>
        <Text style={{color:"#03b89a"}}>
          Read User License Agreement
        </Text>
</View>
    </View>
  );


};

export default signIn;
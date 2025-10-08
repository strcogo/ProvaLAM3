import React, { useState } from "react";
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity } from "react-native";
import Styles from "./style";
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_NAME = "@user_name";
const USER_PASSWORD = "@user_password";
const USER_LOGGED = "@user_logged";

export function Login({navigation}: any) {

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
 
  const handleLogin = async () => {
  
    if (usuario.trim() === "" || senha.trim() === "") {
      Alert.alert("Erro", "Por favor, preencha o usuário e a senha.");
      return;
    }

    try {
      const savedName = await AsyncStorage.getItem(USER_NAME);
      const savedPassword = await AsyncStorage.getItem(USER_PASSWORD);

      if (usuario === savedName && senha === savedPassword) {
        
        await AsyncStorage.setItem(USER_LOGGED, "s");
        
        Alert.alert("Sucesso", `Login de ${usuario} realizado!`);
        navigation.navigate('Home')

      } else {
        Alert.alert("Erro de Login", "Verifique o usuário e a senha.");
        
        await AsyncStorage.removeItem(USER_LOGGED);
      }
    } catch (error) {
      console.error("Erro ao tentar fazer login:", error);
      Alert.alert("Erro Interno", "Não foi possível verificar o login. Tente novamente.");
    }
  };

  return (
    
    <View style={Styles.container}>
      <Text style={Styles.titulo}>Login</Text>

      <TextInput
        placeholder="Nome de Usuário"
        value={usuario}
        onChangeText={setUsuario}
        style={Styles.textoInput}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        style={Styles.textoInput}
        secureTextEntry={true}
      />

      <TouchableOpacity style={Styles.botaoLogin} onPress={handleLogin}>
        <Text style={Styles.botaoText}>Entrar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={Styles.botaoSecundario} 
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={Styles.botaoSecundarioText}>Ainda não tem conta? Cadastre-se</Text>
      </TouchableOpacity>

    </View>
  );
}
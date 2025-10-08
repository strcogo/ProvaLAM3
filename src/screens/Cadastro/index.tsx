import React, { useState } from "react";
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity } from "react-native";
import styles from "./style";
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_NAME = "@user_name";
const USER_PASSWORD = "@user_password";
const USER_LOGGED = "@user_logged";

export function Cadastro({navigation}: any) {

  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
  
    if (nome.trim() === "" || senha.trim() === "") {
      Alert.alert("Erro", "Verifique suas credenciais.");
        return
    } else {
      Alert.alert("Sucesso", "Bem-vindo(a)!");
      AsyncStorage.setItem(USER_NAME, nome);
      AsyncStorage.setItem(USER_PASSWORD, senha);
      navigation.navigate('Login')
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>

      <TextInput
        placeholder="Nome de Usuário"
        value={nome}
        onChangeText={setNome}
        style={styles.texto}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        style={styles.texto}
        secureTextEntry={true}
      />

      <TouchableOpacity style={styles.botaoLogin} onPress={handleLogin}>
        <Text style={styles.botaoText}>Entrar</Text>
      </TouchableOpacity>

    </View>
  );
}
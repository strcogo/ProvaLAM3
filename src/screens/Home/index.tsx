import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from "./style";


const USER_NAME = "@user_name";
const USER_LOGGED = "@user_logged";

export function Home({ navigation }: any) {

    const [nome, setNome] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const carregarNomeUsuario = async () => {
            try {
                const savedName = await AsyncStorage.getItem(USER_NAME);

                if (savedName) {
                    setNome(savedName);
                }
            } catch (error) {
                console.error("Erro ao carregar o nome do usuário:", error);
            } finally {
                setLoading(false);
            }
        };

        carregarNomeUsuario();
    }, []);

    const handleLogout = async () => {

        await AsyncStorage.removeItem(USER_NAME);
        await AsyncStorage.removeItem(USER_LOGGED);

        navigation.replace('Login');
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Carregando dados...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <Image source={require("../../../assets/oi.png")}></Image>

            <Text style={styles.title}>
                Olá{nome ? `, ${nome}` : ""}!
            </Text>

            <Text style={styles.subtitle}>
                Você está logado
            </Text>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutButtonText}>Sair</Text>
            </TouchableOpacity>
        </View>
    );
}
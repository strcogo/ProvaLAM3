import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 30,
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
    },
    titulo: {
        fontSize: 34,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 50,
        color: "#1C1C1C",
    },
    texto: {
        borderWidth: 1,
        borderColor: "#D1D1D6",
        padding: 15,
        marginBottom: 20,
        borderRadius: 12,
        fontSize: 18,
        backgroundColor: "#F7F7F8",
    },
    botaoLogin: {
        backgroundColor: "#007AFF",
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginTop: 10,
        alignItems: "center",
    },
    botaoText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "700",
    },
    mensagem: {
        textAlign: "center",
        marginBottom: 15,
        fontSize: 16,
        padding: 10,
        borderRadius: 8,
    },
    mensagemSucesso: {
        backgroundColor: "#E6F4EA",
        color: "#34C759",
    },
    mensagemErro: {
        backgroundColor: "#F8E6E7",
        color: "#FF3B30",
    },
    textoInput: {
        borderWidth: 1,
        borderColor: "#D1D1D6",
        padding: 15,
        marginBottom: 20,
        borderRadius: 12,
        fontSize: 18,
        backgroundColor: "#F7F7F8",
    },
    botaoSecundario: {
        marginTop: 20,
        alignItems: "center",
    },
    botaoSecundarioText: {
        color: "#007AFF",
        fontSize: 16,
        textDecorationLine: 'underline',
    }
});

export default styles;
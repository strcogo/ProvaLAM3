import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },

    title: {
        color: "#000",
        fontSize: 34,
        fontWeight: "bold",
        marginBottom: 15
    },
    subtitle: {
        color: "#000",
        fontSize: 18,
        marginBottom: 40
    },
    loadingText: {
        color: "#000",
        marginTop: 10,
        fontSize: 16
    },
    logoutButton: {
        backgroundColor: "#3bff12",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 8,
        marginTop: 20,
    },
    logoutButtonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "700",
    }
});

export default styles;
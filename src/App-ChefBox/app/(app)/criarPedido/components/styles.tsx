import { fontFamily } from "@/constants/Styles";
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
        paddingTop: 40,
    },
    text: {
        fontSize: 24,
        color: '#333',
    },
    itemContainer: {
        display: "flex",
        backgroundColor: "#fff",
        borderRadius: 8,
        margin: 10,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
        alignContent: "center",
        gap: 15,

    },
    headerChef: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    chefIcon: {
        color: "#fff",
        width: 40,
        height: 40,
        borderRadius: 30,
        fontWeight: "bold",
        fontSize: 20,
        textAlign: "center",
        lineHeight: 40,
    },
    chefName: {
        fontWeight: "bold",
        fontSize: 20,
    },
    chefSpeciality: {
        backgroundColor: "#f0f0f0",
        borderRadius: 5,
        fontSize: 12,
        color: "#666",
        fontFamily: fontFamily.regular,
        paddingHorizontal: 6,
        paddingVertical: 2,
        textAlign: "center",
        alignSelf: "flex-start",
    },
    itemDescription: {
        fontSize: 14,
        color: "#666",
        marginTop: 10,
        flexWrap: 'wrap',     // ← Permite quebra de linha
        flexShrink: 1,
    },
    pratoTitle: {
        fontWeight: "bold",
        alignSelf: "flex-start",
        fontSize: 20,
        color: "#434343",
    },
    pratoQtd: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    pratoNumber: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
    },
    qtdeTextButton: {
        color: "#E53935",
        fontSize: 20,
        fontWeight: "bold",
    },
    qtdeButton: {
        borderWidth: 1,
        borderColor: "#e9e9e9",
        width: 30,
        height: 40,
    },
    qtdeText: {
        fontSize: 18,
        fontWeight: "bold",
        marginHorizontal: 10,
    },
    presentationContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
        flex: 1,
    },
    imagemContainer: {
        width: 70,
        height: 70,
        borderRadius: 50,
        backgroundColor: "#E53935",
    },
    TotalPagar: {
        fontWeight: "bold",
        fontSize: 22,
    },
    TotalPreco: {
        fontSize: 24,
        fontWeight: "bold",
    },
    TotalContainer: {
        padding: 20,
        backgroundColor: "#fff",
        borderTopWidth: 0.5,
        borderTopColor: "#e0e0e0",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    TotalTextButton: {
        color: "#fff"
    },
    TotalButton: {
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    }

});
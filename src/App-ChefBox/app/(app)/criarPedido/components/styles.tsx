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
    },    itemContainer: {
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
    },    itemDescription: {
        fontSize: 14,
        color: "#666",
        marginTop: 10,
        flexShrink: 1,
    },
    pratoTitle: {
        fontWeight: "bold",
        alignSelf: "flex-start",
        fontSize: 20,
        color: "#434343",
    },    pratoQtd: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },    pratoNumber: {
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
    },    presentationContainer: {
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
    },    TotalTextButton: {
        color: "#fff"
    },
    TotalButton: {
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    
    // Modal Styles
    modalContainer: {
        backgroundColor: '#fff',
        margin: 20,
        borderRadius: 16,
        maxHeight: '80%',
    },
    modalHeader: {
        padding: 20,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginTop: 4,
    },
    modalContent: {
        maxHeight: 300,
        paddingHorizontal: 20,
    },
    confirmationItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
    },
    confirmationItemInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    confirmationImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
        backgroundColor: '#f0f0f0',
    },
    confirmationDetails: {
        flex: 1,
    },
    confirmationItemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    confirmationItemQuantity: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    confirmationItemPrice: {
        fontSize: 14,
        color: '#E53935',
        fontWeight: '500',
        marginTop: 2,
    },
    confirmationItemTotal: {
        alignItems: 'flex-end',
    },
    confirmationItemTotalText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    modalFooter: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    modalTotalSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 10,
        backgroundColor: '#f8f8f8',
        borderRadius: 8,
        paddingHorizontal: 16,
    },
    modalTotalLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    modalTotalValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#E53935',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
    },    modalCancelButton: {
        flex: 1,
        borderColor: '#E53935',
    },
    modalConfirmButton: {
        flex: 1,
    },

});
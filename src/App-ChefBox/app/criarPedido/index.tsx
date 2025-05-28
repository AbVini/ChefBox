import IconBack from '@/assets/IconBack';
import StarIcon from '@/assets/StarIcon';
import AppText from '@/components/AppText';
import { fontFamily } from '@/constants/Styles';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { SlideInRight } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { useForm, Controller } from "react-hook-form";


export default function Create() {
    const { control, handleSubmit, setValue, watch } = useForm({
        defaultValues: {
            quantidade: 0,
        },
    });

    const quantidade = watch("quantidade");

    const onSubmit = (data: any) => {
        // Aqui você pode enviar os dados do pedido
        console.log(data);
        router.push("/app/chefBox/pedido");
    };


    return (
        <Animated.View style={{ flex: 1 }} entering={SlideInRight.duration(400)}>
            <View style={styles.container}>
                <View style={styles.itemContainer}>
                    <View style={styles.headerChef}>
                        <TouchableOpacity onPress={() => router.back()}>
                            <IconBack size={24} color="#E53935" />
                        </TouchableOpacity>
                        <AppText style={styles.chefIcon}>LC</AppText>
                        <View style={{ gap: 10 }}>
                            <AppText style={styles.chefName}>Leonardo Cardoso</AppText>
                            <AppText style={styles.chefSpeciality}>Brasileira</AppText>
                        </View>
                    </View>
                    <AppText style={styles.itemDescription}>Descrição do chef</AppText>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 2, marginTop: 10 }}>
                        <StarIcon size={16} color="#FFC107" />
                        <AppText style={{ fontSize: 12, color: "#666" }}>4.5</AppText>
                        <AppText style={{ fontSize: 12, color: "#666" }}> - 10 avaliações</AppText>
                    </View>
                </View>
                <AppText style={styles.pratoTitle}>Pratos</AppText>
                <ScrollView style={{ width: "100%", padding: 0, margin: 0 }}>
                    <View style={styles.itemContainer}>
                        <View style={styles.presentationContainer}>
                            <Image
                                source='https://placehold.co/100x100'
                                style={styles.imagemContainer}
                            />
                            <View>
                                <AppText style={styles.pratoTitle}>
                                    Titulo do prato
                                </AppText>
                                <AppText style={styles.itemDescription}>
                                    descricao prato
                                </AppText>
                            </View>
                        </View>
                        <View style={styles.pratoQtd}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                                <AppText>
                                    Qtde:
                                </AppText>
                                <Controller
                                    control={control}
                                    name="quantidade"
                                    render={({ field: { value } }) => (
                                        <View style={styles.pratoNumber}>
                                            <Button
                                                style={styles.qtdeButton}
                                                onPress={() => setValue("quantidade", Math.max(0, value - 1))}
                                                rippleColor="#ff00001a"
                                            >
                                                <AppText style={styles.qtdeTextButton}>-</AppText>
                                            </Button>
                                            <AppText style={styles.qtdeText}>{value}</AppText>
                                            <Button
                                                style={styles.qtdeButton}
                                                onPress={() => setValue("quantidade", value + 1)}
                                                rippleColor="#ff00001a"
                                            >
                                                <AppText style={styles.qtdeTextButton}>+</AppText>
                                            </Button>
                                        </View>
                                    )}
                                />
                            </View>
                            <AppText>
                                R$ 12,00
                            </AppText>
                        </View>
                    </View>
                </ScrollView>
            </View>
            <View style={styles.TotalContainer}>
                <View>
                    <AppText style={styles.TotalPagar}>
                        Total a Pagar
                    </AppText>
                    <AppText style={styles.TotalPreco}>
                        R$: {(quantidade * 10).toFixed(2).replace(".", ",")}
                    </AppText>
                </View>
                <Button
                    style={styles.TotalButton}
                    buttonColor="#E53935"
                    rippleColor="#ffffffb3"
                    mode="contained"
                    onPress={()=>{}}
                >
                    <AppText style={styles.TotalTextButton}>Realizar Pedido</AppText>
                </Button>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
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
        width: "100%",

    },
    headerChef: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    chefIcon: {
        backgroundColor: "#E53935",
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
        marginTop: 10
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
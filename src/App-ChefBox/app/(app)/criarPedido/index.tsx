import IconBack from '@/assets/IconBack';
import StarIcon from '@/assets/StarIcon';
import AppText from '@/components/AppText';
import LoadingSpinner from '@/components/LoadingSpinner';
import { fontFamily } from '@/constants/Styles';
import { useChefMenuContext } from '@/contexts/MenuChefContext';
import { getInitialsBackgroundColor } from '@/utils/generateProfileColor';
import { translateFoodType } from '@/utils/translations';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { useForm } from "react-hook-form";
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { SlideInRight } from 'react-native-reanimated';


export default function Create() {
    const { notaMediaDoChef, quantidadeAvaliacoes, chefMenuData, isLoading } = useChefMenuContext();
    const chef = chefMenuData?.chef;
    const dishes = chefMenuData?.dishes || [];
    const chefIconColor = getInitialsBackgroundColor(chef?.initials ?? "");

    const { control, handleSubmit, setValue, watch } = useForm({
        defaultValues: {
            quantidade: 0,
        },
    });

    const quantidade = watch("quantidade");

    // Estado para controlar quantidade de cada prato
    const [quantities, setQuantities] = React.useState<{ [key: string]: number }>({});

    // Função para atualizar quantidade de um prato específico
    const updateQuantity = (dishId: string, newQuantity: number) => {
        setQuantities(prev => ({
            ...prev,
            [dishId]: Math.max(0, newQuantity)
        }));
    };

    const calculateTotal = () => {
        return dishes.reduce((total, dish) => {
            const quantity = quantities[dish.id] || 0;
            return total + (dish.price * quantity);
        }, 0);
    };

    const handleCreateOrder = () => {
        const selectedItems = dishes
            .filter(dish => (quantities[dish.id] || 0) > 0)
            .map(dish => ({
                dishId: dish.id,
                quantity: quantities[dish.id],
                price: dish.price,
                name: dish.name
            }));

        if (selectedItems.length === 0) {
            alert('Selecione pelo menos um prato!');
            return;
        }

        // Aqui você pode navegar para a próxima tela ou criar o pedido
        console.log('Itens selecionados:', selectedItems);
        console.log('Total:', calculateTotal());

        // router.push("/confirmarPedido", { items: selectedItems, total: calculateTotal() });
    };


    const onSubmit = (data: any) => {
        router.push("/app/chefBox/pedido");
    };


    if (isLoading) {
        return (
            <LoadingSpinner isLoading={isLoading} text="Carregando cardápio..." />
        );
    }

    return (
        <Animated.View style={{ flex: 1 }} entering={SlideInRight.duration(400)}>
            <View style={styles.container}>
                <View style={styles.itemContainer}>
                    <View style={styles.headerChef}>
                        <TouchableOpacity onPress={() => router.back()}>
                            <IconBack size={24} color="#E53935" />
                        </TouchableOpacity>
                        <AppText style={[
                            styles.chefIcon,
                            { backgroundColor: chefIconColor }
                        ]}>
                            {chef?.initials}
                        </AppText>
                        <View style={{ gap: 10 }}>
                            <AppText style={styles.chefName}>{chef?.name}</AppText>
                            <AppText style={styles.chefSpeciality}>{translateFoodType(chef?.foodType?.toString() ?? 'OTHER')}</AppText>
                        </View>
                    </View>
                    <AppText style={styles.itemDescription}>{chef?.about}</AppText>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 2, marginTop: 10 }}>
                        <StarIcon size={16} color="#FFC107" />
                        <AppText style={{ fontSize: 12, color: "#666" }}>{notaMediaDoChef}</AppText>
                        <AppText style={{ fontSize: 12, color: "#666" }}>
                            {quantidadeAvaliacoes > 1
                                ? ` - ${quantidadeAvaliacoes} avaliações`
                                : ` - ${quantidadeAvaliacoes} avaliação`}
                        </AppText>
                    </View>
                </View>
                <AppText style={styles.pratoTitle}>Pratos</AppText>
                <ScrollView style={{ width: "100%", padding: 0, margin: 0 }}>
                    {dishes.map((dish, index) => (
                        <View style={styles.itemContainer} key={dish.id || index}>
                            <View style={styles.presentationContainer}>
                                <Image
                                    source={dish.imageUrl || 'https://placehold.co/70x70'}
                                    style={styles.imagemContainer}
                                />
                                <View style={{ flex: 1 }}>
                                    <AppText style={styles.pratoTitle}>
                                        {dish.name}
                                    </AppText>
                                    <AppText style={styles.itemDescription}>
                                        {dish.description}
                                    </AppText>
                                </View>
                            </View>
                            <View style={styles.pratoQtd}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                                    <AppText>Qtde:</AppText>
                                    <View style={styles.pratoNumber}>
                                        <Button
                                            style={styles.qtdeButton}
                                            onPress={() => updateQuantity(dish.id, (quantities[dish.id] || 0) - 1)}
                                            rippleColor="#ff00001a"
                                        >
                                            <AppText style={styles.qtdeTextButton}>-</AppText>
                                        </Button>
                                        <AppText style={styles.qtdeText}>
                                            {quantities[dish.id] || 0}
                                        </AppText>
                                        <Button
                                            style={styles.qtdeButton}
                                            onPress={() => updateQuantity(dish.id, (quantities[dish.id] || 0) + 1)}
                                            rippleColor="#ff00001a"
                                        >
                                            <AppText style={styles.qtdeTextButton}>+</AppText>
                                        </Button>
                                    </View>
                                </View>
                                <AppText>
                                    R$ {dish.price.toFixed(2).replace(".", ",")}
                                </AppText>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </View>
            <View style={styles.TotalContainer}>
                <View>
                    <AppText style={styles.TotalPagar}>Total a Pagar</AppText>
                    <AppText style={styles.TotalPreco}>
                        R$ {calculateTotal().toFixed(2).replace(".", ",")}
                    </AppText>
                </View>
                <Button
                    style={styles.TotalButton}
                    buttonColor="#E53935"
                    rippleColor="#ffffffb3"
                    mode="contained"
                    onPress={handleCreateOrder}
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
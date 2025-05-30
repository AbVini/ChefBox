import AppText from '@/components/AppText';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useChefMenuContext } from '@/contexts/MenuChefContext';
import { getInitialsBackgroundColor } from '@/utils/generateProfileColor';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { useForm } from "react-hook-form";
import { ScrollView, View } from 'react-native';
import { Button } from 'react-native-paper';
import Animated, { SlideInRight } from 'react-native-reanimated';
import ChefHeader from './components/ChefHeader';
import { styles } from './components/styles';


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



    const dishesWithOffer = dishes.map((dish, index) => {
        if (dish.specialOffer && dish.specialOffer.newPrice) {
            return {
                ...dish,
                hasOffer: true,
                originalPrice: dish.price,
                price: dish.specialOffer.newPrice
            };
        }
        return {
            ...dish,
            hasOffer: false,
            originalPrice: dish.price,
            price: dish.price  // Mantém o preço original
        };

    });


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
        return dishesWithOffer.reduce((total, dish) => {
            const quantity = quantities[dish.id] || 0;
            return total + (dish.price * quantity);
        }, 0);
    };

    const handleCreateOrder = () => {
        const selectedItems = dishesWithOffer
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
    const getDiscountPercentage = (originalPrice: number, newPrice: number) => {
        if (!originalPrice || !newPrice || originalPrice <= 0) return 0;
        const discount = ((originalPrice - newPrice) / originalPrice) * 100;
        return Math.round(discount);
    };


    if (isLoading) {
        return (
            <LoadingSpinner isLoading={isLoading} text="Carregando cardápio..." />
        );
    }

    return (
        <Animated.View style={{ flex: 1 }} entering={SlideInRight.duration(400)}>
            <View style={styles.container}>
                <ChefHeader/>
                <AppText style={styles.pratoTitle}>Pratos</AppText>
                <ScrollView style={{ width: "100%", padding: 0, margin: 0 }}>
                    {dishesWithOffer.map((dish, index) => (
                        <View style={styles.itemContainer} key={dish.id || index}>
                            <View style={styles.presentationContainer}>
                                <Image
                                    source={dish.imageUrl || 'https://placehold.co/70x70'}
                                    style={styles.imagemContainer}
                                />
                                <View style={{ flex: 1 }}>
                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                                        <AppText style={styles.pratoTitle}>
                                            {dish.name}
                                        </AppText>
                                        {dish.hasOffer && (
                                            <View style={{ position: "relative", right: 50, bottom: 35, backgroundColor: "#E53935", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 6 }}>
                                                <AppText style={{ color: "#fff", fontSize: 10, fontWeight: "bold" }}>
                                                    🔥 OFERTA
                                                </AppText>
                                            </View>
                                        )}
                                    </View>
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
                                <View>
                                    {dish.hasOffer ? (
                                        <>
                                            <AppText style={{ fontSize: 12, color: "#999", textDecorationLine: "line-through" }}>
                                                R$ {dish.originalPrice.toFixed(2).replace(".", ",")}
                                            </AppText>
                                            <AppText style={{ fontSize: 16, fontWeight: "bold", color: "#12c902c1" }}>
                                                R$ {dish.price.toFixed(2).replace(".", ",")}
                                            </AppText>
                                        </>
                                    ) : (
                                        <AppText style={{ fontSize: 16, fontWeight: "bold" }}>
                                            R$ {dish.price.toFixed(2).replace(".", ",")}
                                        </AppText>
                                    )}
                                </View>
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
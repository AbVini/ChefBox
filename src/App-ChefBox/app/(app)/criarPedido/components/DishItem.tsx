import AppText from '@/components/AppText';
import { Image } from 'expo-image';
import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-paper';
import { styles } from './styles';

interface DishItemProps {
    dish: {
        id: string;
        name: string;
        description: string;
        imageUrl?: string;
        price: number;
        hasOffer: boolean;
        originalPrice: number;
    };
    quantity: number;
    onUpdateQuantity: (dishId: string, newQuantity: number) => void;
}

export default function DishItem({ dish, quantity, onUpdateQuantity }: DishItemProps) {
    return (
        <View style={styles.itemContainer}>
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
                            onPress={() => onUpdateQuantity(dish.id, quantity - 1)}
                            rippleColor="#ff00001a"
                        >
                            <AppText style={styles.qtdeTextButton}>-</AppText>
                        </Button>
                        <AppText style={styles.qtdeText}>
                            {quantity}
                        </AppText>
                        <Button
                            style={styles.qtdeButton}
                            onPress={() => onUpdateQuantity(dish.id, quantity + 1)}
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
    );
}

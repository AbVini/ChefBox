import IconBack from '@/assets/IconBack';
import StarIcon from '@/assets/StarIcon';
import AppText from '@/components/AppText';
import { useChefMenuContext } from '@/contexts/MenuChefContext';
import { getInitialsBackgroundColor } from '@/utils/generateProfileColor';
import { translateFoodType } from '@/utils/translations';
import { router } from 'expo-router';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';


export default function ChefHeader() {
    const { notaMediaDoChef, quantidadeAvaliacoes, chefMenuData } = useChefMenuContext();
    const chef = chefMenuData?.chef;
    const chefIconColor = getInitialsBackgroundColor(chef?.initials ?? "");

    return (
        <View style={styles.itemContainer}>
            <View style={styles.headerChef}>
                <TouchableOpacity onPress={() => router.push("/(app)/(tabs)/pedidos")}>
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
                    <AppText style={styles.chefSpeciality}>
                        {translateFoodType(chef?.foodType?.toString() ?? 'OTHER')}
                    </AppText>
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
    );
}
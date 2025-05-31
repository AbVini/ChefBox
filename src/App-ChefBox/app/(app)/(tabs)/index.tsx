import AppText from "@/components/AppText";
import { colors, fontFamily } from "@/constants/Styles";
import { useChefMenuContext } from "@/contexts/MenuChefContext";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();
    const { fetchChefMenu,fetchReviews } = useChefMenuContext();
  

  // Dados simulados dos chefs (baseados na imagem)
  const chefs = [
    {
      id: "68102a37060482cb0f7257dd",
      name: "Leonardo Cardoso",
      initials: "LC",
      specialty: "Brasileira",
      dishOptions: 8,
      description:
        "Chef especializado em culinária mineira contemporânea com mais de 15 anos de experiência. Formado pela Escola de Gastronomia...",
      location: "BELO HORIZONTE",
      backgroundColor: "#36bfec",
    },
    {
      id: '68102a37060482cb0f7257de',
      name: "Mariana Santos",
      initials: "MS",
      specialty: "Saudável",
      dishOptions: 5, 
      description:
        "Chef especializada em culinária saudável e funcional. Apaixonada por criar pratos que combinam sabor e nutrição.",
      location: "BELO HORIZONTE",
      backgroundColor: "#f9a73e",
    },
    {
      id: '68102a37060482cb0f7257df',
      name: "Jorge Cavalcanti",
      initials: "JC",
      specialty: "Italiana",
      dishOptions: 6,
      description:
        "Trabalhou como chef auxiliar em uma renomada cozinha italiana...",
      location: "BELO HORIZONTE",
      backgroundColor: "#8a43c9",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <MaterialCommunityIcons name="filter-variant" size={24} color="#666" />
        <AppText style={styles.filterText}>Filtros</AppText>
        <View style={styles.filterBadge}>
          <AppText style={styles.filterBadgeText}>1</AppText>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {chefs.map((chef) => (
          <React.Fragment key={chef.id}>
            <TouchableOpacity
              style={styles.chefCard}
              onPress={() => {
                router.replace("/criarPedido")
                fetchChefMenu(chef.id);
                fetchReviews(chef.id);
              
              }}
            >
              <View style={styles.chefHeader}>
                <View
                  style={[
                    styles.chefAvatar,
                    { backgroundColor: chef.backgroundColor },
                  ]}
                >
                  <AppText style={styles.chefInitials}>{chef.initials}</AppText>
                </View>

                <View style={styles.chefInfo}>
                  <AppText style={styles.chefName}>{chef.name}</AppText>
                  <View style={styles.specialtyContainer}>
                    <AppText style={styles.specialtyText}>
                      {chef.specialty}
                    </AppText>
                  </View>
                  <AppText style={styles.dishOptions}>
                    {chef.dishOptions} opções de pratos
                  </AppText>
                </View>
              </View>

              <View style={styles.chefDescription}>
                <AppText style={styles.descriptionText}>
                  {chef.description}
                </AppText>
                <AppText style={styles.locationText}>{chef.location}</AppText>
              </View>
            </TouchableOpacity>
          </React.Fragment>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  filterText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#333",
    fontFamily: fontFamily.medium,
  },
  filterBadge: {
    backgroundColor: colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  filterBadgeText: {
    color: "white",
    fontSize: 12,
    fontFamily: fontFamily.medium,
  },
  scrollView: {
    flex: 1,
  },
  chefCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    margin: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  chefHeader: {
    flexDirection: "row",
    marginBottom: 12,
  },
  chefAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  chefInitials: {
    color: "white",
    fontSize: 24,
    fontFamily: fontFamily.medium,
  },
  chefInfo: {
    flex: 1,
    justifyContent: "center",
  },
  chefName: {
    fontSize: 18,
    fontFamily: fontFamily.bold,
    marginBottom: 4,
    color: "#333",
  },
  specialtyContainer: {
    backgroundColor: "#f0f0f0",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  specialtyText: {
    fontSize: 12,
    color: "#666",
    fontFamily: fontFamily.regular,
  },
  dishOptions: {
    fontSize: 12,
    color: "#777",
    fontFamily: fontFamily.regular,
  },
  chefDescription: {
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
    marginBottom: 8,
    fontFamily: fontFamily.regular,
  },
  locationText: {
    fontSize: 14,
    color: "#555",
    fontFamily: fontFamily.medium,
  },
});

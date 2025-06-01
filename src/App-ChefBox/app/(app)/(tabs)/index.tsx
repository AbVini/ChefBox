import AppText from "@/components/AppText";
import FilterModal from "@/components/FilterModal";
import { colors, fontFamily } from "@/constants/Styles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React, { useState, useMemo } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  // Estado para controle do modal de filtros
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState({
    name: "",
    city: "",
    foodType: "",
  });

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
    },    {
      id: '68102a37060482cb0f7257df',
      name: "Jorge Cavalcanti",
      initials: "JC",
      specialty: "Italiana",
      dishOptions: 6,
      description:
        "Trabalhou como chef auxiliar em uma renomada cozinha italiana...",
      location: "CONTAGEM",
      backgroundColor: "#8a43c9",
    },
    {
      id: '68102a37060482cb0f7257e0',
      name: "Fernanda Silva",
      initials: "FS",
      specialty: "Mexicana",
      dishOptions: 9,
      description:
        "Chef especializada em culinária mexicana autêntica. Apaixonada por especiarias e sabores intensos, combina tradição mexicana com toques brasileiros.",
      location: "BELO HORIZONTE",
      backgroundColor: "#e74c3c",
    },
    {
      id: '68102a37060482cb0f7257e1',
      name: "Carlos Yamamoto",
      initials: "CY",
      specialty: "Japonesa",
      dishOptions: 7,
      description:
        "Chef brasileiro descendente de japoneses, especialista em culinária tradicional japonesa. Mestre em técnicas de preparo de peixes e frutos do mar.",
      location: "BELO HORIZONTE",
      backgroundColor: "#2c3e50",
    },
  ];

  // Filtrar chefs com base nos filtros aplicados
  const filteredChefs = useMemo(() => {
    return chefs.filter((chef) => {
      const matchesName = filters.name
        ? chef.name.toLowerCase().includes(filters.name.toLowerCase())
        : true;
      const matchesCity = filters.city
        ? chef.location.toLowerCase().includes(filters.city.toLowerCase())
        : true;
      const matchesFoodType = filters.foodType
        ? chef.specialty.toLowerCase().includes(filters.foodType.toLowerCase())
        : true;

      return matchesName && matchesCity && matchesFoodType;
    });
  }, [chefs, filters]);

  // Contar quantos filtros estão ativos
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.name) count++;
    if (filters.city) count++;
    if (filters.foodType) count++;
    return count;
  }, [filters]);

  const handleOpenFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleCloseFilterModal = () => {
    setIsFilterModalVisible(false);
  };

  const handleApplyFilters = () => {
    // Os filtros já são aplicados automaticamente através do useMemo
    console.log("Filtros aplicados:", filters);
  };

  const handleClearFilters = () => {
    setFilters({
      name: "",
      city: "",
      foodType: "",
    });
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.filterContainer}
        onPress={handleOpenFilterModal}
      >
        <MaterialCommunityIcons name="filter-variant" size={24} color="#666" />
        <AppText style={styles.filterText}>Filtros</AppText>
        {activeFiltersCount > 0 && (
          <View style={styles.filterBadge}>
            <AppText style={styles.filterBadgeText}>
              {activeFiltersCount}
            </AppText>
          </View>
        )}
      </TouchableOpacity>

      <ScrollView style={styles.scrollView}>
        {filteredChefs.map((chef) => (
          <React.Fragment key={chef.id}>
            <TouchableOpacity
              style={styles.chefCard}
              onPress={() => router.push("/pedidos")}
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
        
        {filteredChefs.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons 
              name="chef-hat" 
              size={64} 
              color="#ccc" 
            />
            <AppText style={styles.emptyStateText}>
              Nenhum chef encontrado
            </AppText>
            <AppText style={styles.emptyStateSubtext}>
              Tente ajustar os filtros para encontrar mais resultados
            </AppText>
          </View>
        )}
      </ScrollView>

      <FilterModal
        visible={isFilterModalVisible}
        onClose={handleCloseFilterModal}
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />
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
  },  locationText: {
    fontSize: 14,
    color: "#555",
    fontFamily: fontFamily.medium,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyStateText: {
    fontSize: 18,
    fontFamily: fontFamily.medium,
    color: "#666",
    marginTop: 16,
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 14,
    fontFamily: fontFamily.regular,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 20,
  },
});

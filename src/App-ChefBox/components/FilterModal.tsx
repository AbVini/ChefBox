import React from "react";
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { TextInput, Button } from "react-native-paper";
import AppText from "./AppText";
import { colors, fontFamily } from "@/constants/Styles";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  filters: {
    name: string;
    city: string;
    foodType: string;
  };
  onFiltersChange: (filters: {
    name: string;
    city: string;
    foodType: string;
  }) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
}

export default function FilterModal({
  visible,
  onClose,
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearFilters,
}: FilterModalProps) {
  const handleFilterChange = (field: string, value: string) => {
    onFiltersChange({
      ...filters,
      [field]: value,
    });
  };

  const handleApply = () => {
    onApplyFilters();
    onClose();
  };

  const handleClear = () => {
    onClearFilters();
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContainer}>
              <View style={styles.header}>
                <AppText style={styles.title}>Filtros</AppText>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.content}>
                <View style={styles.inputContainer}>
                  <AppText style={styles.label}>Nome do Chef</AppText>
                  <TextInput
                    mode="outlined"
                    value={filters.name}
                    onChangeText={(value) => handleFilterChange("name", value)}
                    placeholder="Digite o nome do chef"
                    style={styles.input}
                    theme={{
                      colors: {
                        primary: colors.primary,
                      },
                    }}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <AppText style={styles.label}>Cidade</AppText>
                  <TextInput
                    mode="outlined"
                    value={filters.city}
                    onChangeText={(value) => handleFilterChange("city", value)}
                    placeholder="Digite a cidade"
                    style={styles.input}
                    theme={{
                      colors: {
                        primary: colors.primary,
                      },
                    }}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <AppText style={styles.label}>Tipo de Comida</AppText>
                  <TextInput
                    mode="outlined"
                    value={filters.foodType}
                    onChangeText={(value) =>
                      handleFilterChange("foodType", value)
                    }
                    placeholder="Ex: Brasileira, Italiana, Saudável"
                    style={styles.input}
                    theme={{
                      colors: {
                        primary: colors.primary,
                      },
                    }}
                  />
                </View>
              </View>

              <View style={styles.buttonContainer}>
                <Button
                  mode="outlined"
                  onPress={handleClear}
                  style={[styles.button, styles.clearButton]}
                  labelStyle={styles.clearButtonText}
                >
                  Limpar
                </Button>
                <Button
                  mode="contained"
                  onPress={handleApply}
                  style={[styles.button, styles.applyButton]}
                  labelStyle={styles.applyButtonText}
                  buttonColor={colors.primary}
                >
                  Aplicar
                </Button>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 20,
    fontFamily: fontFamily.bold,
    color: "#333",
  },
  closeButton: {
    padding: 5,
  },
  content: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: fontFamily.medium,
    color: "#333",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 6,
  },
  clearButton: {
    borderColor: "#ccc",
  },
  clearButtonText: {
    color: "#666",
    fontFamily: fontFamily.medium,
  },
  applyButton: {
    elevation: 0,
  },
  applyButtonText: {
    color: "#fff",
    fontFamily: fontFamily.medium,
  },
});

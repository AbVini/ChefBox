import React, { useState } from "react";
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
}

const OrderReview = () => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");

  const mockOrderItems: OrderItem[] = [
    { id: "1", name: "Chicken with Okra", quantity: 3 },
    { id: "2", name: "Fish Stew", quantity: 1 },
  ];

  const handleRatingChange = (value: number): void => {
    setRating(value);
  };

  const handleSubmit = (): void => {
    console.log("Submitted review:", {
      rating,
      comment,
    });
  };

  const renderOrderItem: ListRenderItem<OrderItem> = ({ item }) => (
    <View style={styles.itemContainer}>
      {/* <Image source={{ uri: item.imageUrl }} style={styles.itemImage} /> */}
      <Text style={styles.itemName}>
        {item.quantity}x {item.name}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AVALIAÇÃO DO PEDIDO</Text>
      <Text style={styles.sectionTitle}>Detalhes do pedido</Text>
      <FlatList
        data={mockOrderItems}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
      />
      <View style={{ alignItems: "center" }}>
        <Text style={styles.sectionTitle}>
          Escolha de 1 a 5 estrelas para avaliar
        </Text>
      </View>
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => handleRatingChange(star)}>
            <Text
              style={[
                styles.star,
                rating >= star ? styles.starFilled : styles.starEmpty,
              ]}
            >
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.commentInput}
        placeholder="Comentário..."
        placeholderTextColor="#aaa"
        value={comment}
        onChangeText={setComment}
        multiline
      />
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Enviar avaliação</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderReview;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    marginTop: 20,
    marginBottom: 8,
    fontWeight: "600",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  itemImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 10,
  },
  itemName: {
    fontSize: 14,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 16,
  },
  star: {
    fontSize: 32,
    marginHorizontal: 4,
  },
  starFilled: {
    color: "#f79e1b",
  },
  starEmpty: {
    color: "#ddd",
  },
  commentInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    height: 100,
    padding: 10,
    fontSize: 14,
    textAlignVertical: "top",
    backgroundColor: "#f8f8f8",
  },
  submitButton: {
    backgroundColor: "#e53935",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 16,
  },
  submitButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});

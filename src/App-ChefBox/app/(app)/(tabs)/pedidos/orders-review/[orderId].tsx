import React, { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useOrderContext } from "@/contexts/OrderContext";
import { OrderItemDto } from "@/interfaces/order";
import { Rating } from "@/interfaces/orderReview";
import { orderReviewService } from "@/services/orderReviewService/orderReviewService";
import Toast from "react-native-toast-message";

const OrderReview = () => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");
  const { orderId } = useLocalSearchParams();
  const { order } = useOrderContext();

  const mockOrderItems: OrderItemDto[] = [
    { dishId: "1", dishName: "Chicken with Okra", quantity: 3 },
    { dishId: "2", dishName: "Fish Stew", quantity: 1 },
  ];

  const handleRatingChange = (value: number): void => {
    setRating(value);
  };

  // const handleSubmit = (): void => {
  //   console.log("Submitted review:", {
  //     orderId,
  //     rating,
  //     comment,
  //   });
  // };

  const handleSubmit = async (): Promise<void> => {
    if (!orderId || typeof orderId !== "string") return;

    const ratingMap: { [key: number]: Rating } = {
      1: "ONE",
      2: "TWO",
      3: "THREE",
      4: "FOUR",
      5: "FIVE",
    };

    if (rating === 0) {
      Toast.show({
        type: "info",
        text1: "Selecione uma avaliação de 1 a 5 estrelas",
      });
      return;
    }

    try {
      await orderReviewService.addReview(orderId, {
        rating: ratingMap[rating],
        comment,
        createdAt: new Date().toISOString(),
      });

      Toast.show({
        type: "success",
        text1: "Avaliação enviada com sucesso!",
      });

      setRating(0);
      setComment("");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Erro ao enviar avaliação",
        text2: error.message,
      });
    }
  };

  const renderOrderItem: ListRenderItem<OrderItemDto> = ({ item }) => (
    <View style={styles.itemContainer}>
      {/* <Image source={{ uri: item.imageUrl }} style={styles.itemImage} /> */}
      <Text style={styles.itemName}>
        {item.quantity}x {item.dishName}
      </Text>
    </View>
  );

  if (!order) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Pedido não encontrado.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AVALIAÇÃO DO PEDIDO</Text>
      <Text style={styles.sectionTitle}>Detalhes do pedido</Text>
      <FlatList
        // data={mockOrderItems}
        data={order?.Items}
        keyExtractor={(item) => item.dishId}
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

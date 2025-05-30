import AppText from "@/components/AppText";
import { fontFamily } from "@/constants/Styles";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

//chef data (TODO: remove mock data and recover from database)
const chefMap: Record<string, { initials: string; name: string; avatarColor: string }> = {
  "67e44f09505fdc8595ba1631": {
    initials: "LC",
    name: "Leonardo Cardoso",
    avatarColor: "#36bfec",
  },
};

const orderList: {
  _id: string;
  orderNumber: number;
  customerName: string;
  customerAddress: string;
  chefId: string;
  items: { dishId: string; quantity: number; dishName: string }[];
  totalPrice: number;
  status: OrderStatus;
}[] = [
  {
    _id: "681a93d8a27e7d0a3cf876ce",
    orderNumber: 9,
    customerName: "Rodolfo Iannazzo Querino da Silva",
    customerAddress: "Av. Brasil, 1666 - Funcionários, Belo Horizonte",
    chefId: "67e44f09505fdc8595ba1631",
    items: [
      { dishId: "681a613f987035d5486f24aa", quantity: 5, dishName: "Salada de Quinoa com Frango" },
    ],
    totalPrice: 144.5,
    status: "PENDING",
  },
  {
    _id: "681a93d8a27e7d0a3cf876cf",
    orderNumber: 10,
    customerName: "Rodolfo Iannazzo Querino da Silva",
    customerAddress: "Av. Brasil, 1666 - Funcionários, Belo Horizonte",
    chefId: "67e44f09505fdc8595ba1631",
    items: [
      { dishId: "681a613f987035d5486f24aa", quantity: 2, dishName: "Salada de Quinoa com Frango" },
    ],
    totalPrice: 80.0,
    status: "DELIVERED",
  },
  {
    _id: "681a93d8a27e7d0a3cf876d0",
    orderNumber: 11,
    customerName: "Rodolfo Iannazzo Querino da Silva",
    customerAddress: "Av. Brasil, 1666 - Funcionários, Belo Horizonte",
    chefId: "67e44f09505fdc8595ba1631",
    items: [
      { dishId: "681a613f987035d5486f24aa", quantity: 1, dishName: "Salada de Quinoa com Frango" },
    ],
    totalPrice: 40.0,
    status: "ACCEPTED",
  },
];

type OrderStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "OUT_FOR_DELIVERY" | "DELIVERED";

const statusMap: Record<OrderStatus, { color: string; label: string }> = {
  PENDING: { color: "#FFC107", label: "Pendente" },
  ACCEPTED: { color: "#4CAF50", label: "Aceito" },
  REJECTED: { color: "#F44336", label: "Rejeitado" },
  OUT_FOR_DELIVERY: { color: "#FF9800", label: "Saiu para entrega" },
  DELIVERED: { color: "#36bfec", label: "Entregue" },
};

export default function PedidosPage() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <AppText style={styles.headerBold}>MEUS PEDIDOS</AppText>
      <ScrollView style={{ flex: 1 }}>
        {orderList.map((order) => {
          const chef = chefMap[order.chefId] || { initials: "?", name: "Chef Desconhecido", avatarColor: "#ccc" };
          return (
            <View key={order._id} style={styles.card}>
              <View style={styles.statusRow}>
                <View style={[styles.statusCircle, { backgroundColor: statusMap[order.status].color }]} />
                <AppText style={[styles.statusLabel, { color: statusMap[order.status].color }]}> 
                  {statusMap[order.status].label}
                </AppText>
              </View>
              <View style={styles.chefRow}>
                <View style={[styles.avatar, { backgroundColor: chef.avatarColor }]}> 
                  <AppText style={styles.avatarText}>{chef.initials}</AppText>
                </View>
                <AppText style={styles.chefNameBold}>
                  {chef.name} - Nº {order.orderNumber}
                </AppText>
              </View>
              <View style={styles.dishesList}>
                {order.items.map((item, idx) => (
                  <AppText style={styles.dishText} key={idx}>
                    {item.quantity}x {item.dishName}
                  </AppText>
                ))}
              </View>
              <View style={styles.totalRow}>
                <AppText style={styles.totalTextBold}>
                  Total: <AppText style={{ fontFamily: fontFamily.bold }}>R$ {order.totalPrice.toFixed(2).replace('.', ',')}</AppText>
                </AppText>
                {order.status === "PENDING" && (
                  <TouchableOpacity style={styles.actionButton}>
                    <AppText style={styles.buttonText}>Cancelar pedido</AppText>
                  </TouchableOpacity>
                )}
                {order.status === "DELIVERED" && (
                  <TouchableOpacity style={styles.actionButton}>
                    <AppText style={styles.buttonText}>Avaliar pedido</AppText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    textAlign: "center",
    marginVertical: 18,
    color: "#333",
  },
  headerBold: {
    fontFamily: fontFamily.bold,
    fontSize: 20,
    textAlign: "center",
    marginVertical: 18,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 14,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  statusCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  statusLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    textTransform: "uppercase",
  },
  chefRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: fontFamily.medium,
  },
  chefName: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    color: "#333",
  },
  chefNameBold: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    color: "#333",
  },
  dishesList: {
    marginBottom: 8,
    marginTop: 8,
  },
  dishText: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: "#555",
    marginBottom: 2,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  totalText: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    color: "#222",
  },
  totalTextBold: {
    fontFamily: fontFamily.bold,
    fontSize: 15,
    color: "#222",
  },
  actionButton: {
    backgroundColor: "#F44336",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    color: "#fff",
    fontFamily: fontFamily.bold,
    fontSize: 15,
    textAlign: "center",
  },
});

import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { selectCartTotal, type RootState } from "../store/store";

// Câu 10. Hiển thị các món, tổng tiền và thông báo khi giỏ trống.
export default function CartScreen() {
    const items = useSelector((state: RootState) => state.cart.items);
    const total = useSelector(selectCartTotal);

    return (
        <View style={styles.container}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text>Giỏ hàng trống.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text>{item.name}</Text>
                        <Text>{item.price.toLocaleString("vi-VN")}đ</Text>
                    </View>
                )}
            />
            <Text style={styles.total}>
                Tổng: {total.toLocaleString("vi-VN")}đ
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        paddingVertical: 8,
    },
    total: { fontSize: 18, fontWeight: "bold", marginTop: 12 },
});

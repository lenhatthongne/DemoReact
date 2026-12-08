import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Image, ScrollView, StyleSheet, Text } from "react-native";
import { DRINKS } from "../data/drinks";
import type { RootStackParamList } from "./HomeScreen";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { addToCart, removeFromCart } from "../store/cartSlice";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function DetailScreen({ route }: Props) {
    // Câu 8. Tìm đồ uống theo id nhận từ Home.
    const { id } = route.params;
    const drink = DRINKS.find((item) => item.id === id);

    // Câu 9. Đọc trạng thái giỏ hàng để chọn thao tác thêm hoặc xóa.
    const dispatch = useDispatch<AppDispatch>();
    const isInCart = useSelector((state: RootState) =>
        state.cart.items.some((item) => item.id === id),
    );

    if (!drink) {
        return <Text style={styles.content}>Không tìm thấy đồ uống.</Text>;
    }

    return (
        <ScrollView contentContainerStyle={styles.content}>
            <Image
                source={{ uri: drink.image }}
                style={styles.image}
                resizeMode="cover"
                accessibilityLabel={drink.name}
            />
            <Text style={styles.name}>{drink.name}</Text>
            <Text>Danh mục: {drink.category}</Text>
            <Text>Giá: {drink.price.toLocaleString("vi-VN")}đ</Text>
            <Text>Điểm: {drink.rating.toFixed(1)}</Text>
            <Text>{drink.isAvailable ? "Còn hàng" : "Hết hàng"}</Text>
            <Button
                title={isInCart ? "Xóa khỏi giỏ" : "Thêm vào giỏ"}
                onPress={() => {
                    if (isInCart) {
                        dispatch(removeFromCart(id));
                    } else {
                        dispatch(addToCart(drink));
                    }
                }}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    content: { padding: 16, gap: 8 },
    image: { width: "100%", maxWidth: 320, aspectRatio: 1, borderRadius: 8 },
    name: { fontSize: 24, fontWeight: "bold" },
});

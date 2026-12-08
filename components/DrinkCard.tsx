import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

export type Drink = {
    id: string;
    name: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    isAvailable: boolean;
};
// Câu 3. Props của thẻ đồ uống.
type Props = {
    drink: Drink;
    onSelect: (id: string) => void;
    layout?: "row" | "tile";
};
const DrinkCard = ({ drink, onSelect, layout = "row" }: Props) => {
    // Câu 4. Dùng chung một thẻ cho bố cục hàng và lưới.
    const isTile = layout === "tile";
    const rating = drink.rating.toFixed(1);
    return (
        <TouchableOpacity
            onPress={() => onSelect(drink.id)}
            style={[styles.card, isTile && styles.tile]}
        >
            <View>
                <Image
                    source={{ uri: drink.image }}
                    style={isTile ? styles.tileImage : styles.image}
                />
                {isTile && <Text style={styles.ratingBadge}>{rating}</Text>}
            </View>

            <View style={!isTile && styles.info}>
                <Text style={styles.name} numberOfLines={isTile ? 1 : undefined}>
                    {drink.name}
                </Text>
                {!isTile && <Text style={styles.name}>{drink.category}</Text>}
                <Text style={styles.price}>
                    {drink.price.toLocaleString("vi-VN")}đ
                </Text>
                {!isTile && <Text>{rating}</Text>}
                <Text>{drink.isAvailable ? "Còn hàng" : "Hết hàng"}</Text>
            </View>
        </TouchableOpacity>
    );
};

// Câu 3. Dùng memo để giảm số lần render lại thẻ.
export default React.memo(DrinkCard);

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        gap: 12,
        padding: 12,
        borderRadius: 8,
        backgroundColor: "white",
    },
    image: { width: 72, height: 72, borderRadius: 8 },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: "bold" },
    price: { color: "#6f4e37" },

    tile: { flexDirection: "column", width: "48%" },
    tileImage: { width: "100%", aspectRatio: 1, borderRadius: 8 },
    ratingBadge: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "white",
    },
});

import {
    ActivityIndicator,
    Button,
    FlatList,
    RefreshControl,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
import React, { use, useCallback, useEffect, useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { loadDrinks } from "../data/drinks";
import type { Drink } from "../components/DrinkCard";
import DrinkCard from "../components/DrinkCard";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/store";

export type RootStackParamList = {
    Home: undefined;
    Detail: { id: string };
    Cart: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen = ({ navigation }: Props) => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Câu 5. Lưu chế độ danh sách và đặt số cột tương ứng.
    const [isTile, setIsTile] = useState(false);
    const numColumns = isTile ? 2 : 1;

    const [refreshing, setRefreshing] = useState(false);

    // Câu 6. Tải lại đồ uống từ nút Làm mới hoặc RefreshControl.
    const refresh = async () => {
        setRefreshing(true);
        try {
            setDrinks(await loadDrinks());
        } finally {
            setRefreshing(false);
        }
    };

    // Câu 2. Tải danh sách khi Home được mở lần đầu.
    useEffect(() => {
        loadDrinks()
            .then(setDrinks)
            .finally(() => setLoading(false));
    }, []);

    // Câu 7. Lọc theo tên, bỏ qua chữ hoa và chữ thường.
    const [keyword, setKeyword] = useState("");

    const filteredDrinks = useMemo(() => {
        const q = keyword.trim().toLowerCase();
        return q
            ? drinks.filter((drinks) => drinks.name.toLowerCase().includes(q))
            : drinks;
    }, [drinks, keyword]);

    // Câu 3 và 8. Lưu món đã chọn rồi truyền id sang Detail.
    const handleSelect = useCallback(
        (id: string) => {
            setSelectedId(id);
            navigation.navigate("Detail", { id });
        },
        [navigation],
    );
    const selectedDrink = drinks.find((drink) => drink.id === selectedId);

    // Câu 10. Đọc số món từ Redux để cập nhật nhãn nút Giỏ hàng.
    const cartCount = useSelector(selectCartCount);
    return (
        <SafeAreaView style={styles.container}>
            {/* Câu 1. Tiêu đề màn hình chính. */}
            <Text style={styles.title}>Cafe menu</Text>
            <Button
                title={`Giỏ hàng (${cartCount})`}
                onPress={() => navigation.navigate("Cart")}
            />
            {selectedDrink && (
                <Text style={styles.selected}>
                    Đã chọn: {selectedDrink.name}
                </Text>
            )}
            {/* Câu 7. Nhập và xóa từ khóa tìm kiếm. */}
            <TextInput
                style={styles.input}
                placeholder="Tìm đồ uống..."
                value={keyword}
                onChangeText={setKeyword}
            />
            <Button title="Xóa" onPress={() => setKeyword("")} />
            <Switch value={isTile} onValueChange={setIsTile} />
            <Button title="Làm mới" onPress={refresh} disabled={refreshing} />
            {/* Câu 2. Hiện vòng xoay hoặc danh sách đã tải. */}
            {loading ? (
                <ActivityIndicator size="large" color="#6f4e37" />
            ) : (
                <FlatList
                    data={filteredDrinks}
                    ListEmptyComponent={
                        <Text style={styles.empty}>
                            Không tìm thấy đồ uống.
                        </Text>
                    }
                    keyExtractor={(item) => item.id}
                    key={numColumns}
                    numColumns={numColumns}
                    columnWrapperStyle={
                        isTile ? styles.columnWrapperStyle : undefined
                    }
                    renderItem={({ item }) => (
                        <DrinkCard
                            drink={item}
                            onSelect={handleSelect}
                            layout={isTile ? "tile" : "row"}
                        ></DrinkCard>
                    )}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={refresh}
                        />
                    }
                />
            )}
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f61eb" },
    title: { fontSize: 26, fontWeight: "800", color: "#dfc029db" },
    input: {
        padding: 12,
        borderWidth: 1,
        borderRadius: 8,
    },
    selected: { marginBottom: 12 },
    columnWrapperStyle: { justifyContent: "space-between" },
    empty: { textAlign: "center" },
});

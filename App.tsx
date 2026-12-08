import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import DetailScreen from "./screens/DetailScreen";
import HomeScreen from "./screens/HomeScreen";
import type { RootStackParamList } from "./screens/HomeScreen";
import { Provider } from "react-redux";
import { store } from "./store/store";
import CartScreen from "./screens/CartScreen";

// Câu 8. Tạo Stack để điều hướng giữa Home và Detail.
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
    // Câu 9. Chia sẻ Redux store cho tất cả màn hình.
    return (
        <Provider store={store}>
            {/* Câu 1. Bọc ứng dụng bằng SafeAreaProvider. */}
            <SafeAreaProvider>
                <NavigationContainer>
                    <Stack.Navigator initialRouteName="Home">
                        <Stack.Screen
                            name="Home"
                            component={HomeScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Detail"
                            component={DetailScreen}
                            options={{ title: "Chi tiết đồ uống" }}
                        />
                        {/* Câu 10. Đăng ký màn hình giỏ hàng. */}
                        <Stack.Screen
                            name="Cart"
                            component={CartScreen}
                            options={{ title: "Giỏ hàng" }}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
            </SafeAreaProvider>
        </Provider>
    );
}

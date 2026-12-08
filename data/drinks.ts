import type { Drink } from "../components/DrinkCard";

const img = (seed: string) => `https://picsum.photos/seed/${seed}/400/400`;

// Dữ liệu đề bài và Câu 5d. Có 9 món, trong đó 2 món hết hàng.
export const DRINKS: Drink[] = [
    {
        id: "1",
        name: "Cà phê sữa đá",
        category: "Cà phê",
        price: 25000,
        rating: 9.2,
        image: img("caphesua"),
        isAvailable: true,
    },
    {
        id: "2",
        name: "Bạc xỉu",
        category: "Cà phê",
        price: 29000,
        rating: 8.7,
        image: img("bacxiu"),
        isAvailable: true,
    },
    {
        id: "3",
        name: "Espresso",
        category: "Cà phê",
        price: 35000,
        rating: 8.1,
        image: img("espresso"),
        isAvailable: false,
    },
    {
        id: "4",
        name: "Cappuccino",
        category: "Cà phê",
        price: 45000,
        rating: 8.9,
        image: img("cappuccino"),
        isAvailable: true,
    },
    {
        id: "5",
        name: "Trà đào cam sả",
        category: "Trà",
        price: 39000,
        rating: 9.0,
        image: img("tradao"),
        isAvailable: true,
    },
    {
        id: "6",
        name: "Trà sữa trân châu",
        category: "Trà sữa",
        price: 42000,
        rating: 8.5,
        image: img("trasua"),
        isAvailable: true,
    },
    {
        id: "7",
        name: "Matcha Latte",
        category: "Trà",
        price: 48000,
        rating: 7.8,
        image: img("matcha"),
        isAvailable: false,
    },
    {
        id: "8",
        name: "Sinh tố bơ",
        category: "Sinh tố",
        price: 45000,
        rating: 8.3,
        image: img("sinhtobo"),
        isAvailable: true,
    },
    {
        id: "9",
        name: "Nước ép cam",
        category: "Nước ép",
        price: 32000,
        rating: 7.5,
        image: img("nuocepcam"),
        isAvailable: true,
    },
];

// Câu 2. Mô phỏng tải danh sách sau khoảng 800 ms.
export const loadDrinks = (delay = 800): Promise<Drink[]> =>
    new Promise((resolve) => setTimeout(() => resolve([...DRINKS]), delay));

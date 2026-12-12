export type Product = {
    id: number
    name: string
    category: string
    price: number
}

export const products: Product[] = [
    { id: 1, name: "iPhone 15", category: "phone", price: 1000 },
    { id: 2, name: "Samsung S24", category: "phone", price: 800 },
    { id: 3, name: "Xiaomi 14", category: "phone", price: 500 },
    { id: 4, name: "MacBook Air", category: "laptop", price: 1500 },
    { id: 5, name: "Lenovo ThinkPad", category: "laptop", price: 900 },
    { id: 6, name: "Asus Zenbook", category: "laptop", price: 1200 },
    { id: 7, name: "iPhone 16", category: "phone", price: 1300 },
    { id: 8, name: "MacBook Pro", category: "laptop", price: 2000 },
    { id: 9, name: "Samsung A55", category: "phone", price: 400 },
    { id: 10, name: "HP Pavilion", category: "laptop", price: 700 }
]
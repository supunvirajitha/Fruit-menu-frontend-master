import { PizzaItem, Topping } from "@/types"; // assuming you're reusing PizzaProduct

// Mock fruit data (reusing PizzaProduct type)
const pizzas: PizzaProduct[] = [
  {
    id: "apple",
    name: "Apple",
    category: "Supreme",
    imageUrl:
      "https://hips.hearstapps.com/hmg-prod/images/apples-at-farmers-market-royalty-free-image-1627321463.jpg",
    description: "Crisp, sweet red apples",
    basePrice: 120,
  },
  {
    id: "banana",
    name: "Banana",
    category: "Supreme",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAiE9BZy3SyV4Xb83a3V-e8Ywq6z1bVZlGsA&s",
    description: "Rich in potassium and energy",
    basePrice: 60,
  },
  {
    id: "mango",
    name: "Mango",
    category: "Supreme",
    imageUrl: "https://m.media-amazon.com/images/I/91PD3DRbUaL.jpg",
    description: "Sweet and juicy tropical fruit",
    basePrice: 150,
  },
  {
    id: "grapes",
    name: "Grapes",
    category: "Supreme",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgg1d49uY8Qx_SA9IgB4VC_30POp9wq_Vpig&s",
    description: "Seedless, sweet green grapes",
    basePrice: 100,
  },
  {
    id: "strawberry",
    name: "Strawberry",
    category: "Supreme",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyRIkEgXQ6prN8duYfvZmQB11kyhAwe2S58A&s",
    description: "Fresh red berries, sweet & tart",
    basePrice: 180,
  },
  {
    id: "orange",
    name: "Orange",
    category: "Supreme",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCrnqmz2Sk9fOUssBuaP02dtvIKaPbGSwOAA&s",
    description: "Juicy citrus fruit rich in vitamin C",
    basePrice: 90,
  },
  {
    id: "pineapple",
    name: "Pineapple",
    category: "Supreme",
    imageUrl: "https://www.google.com/search?q=pineapple+https+encrypted+tbn0+gstatic+com+images&oq=Pineapple+https%3A%2F%2Fencrypted-tbn0.gstatic.com&gs_lcrp=EgZjaHJvbWUqBwgDECEYnwUyBggAEEUYOTIHCAEQIRifBTIHCAIQIRifBTIHCAMQIRifBdIBCDg5NjJqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8#sv=CAMSZxowKg5YV0NIX2ZKekxHRUZqTTIOWFdDSF9mSnpMR0VGak06DlBXTG9kRU0xLTZkc2hNIAQqLwobX01WTkxhb3piQ09tYzQtRVBvYzJfc1FzXzUyEg5YV0NIX2ZKekxHRUZqTRgAMAEYByDb5pTtD0oIEAEYASABKAE",
    description: "Tropical fruit with bold flavor",
    basePrice: 160,
  },
  {
    id: "watermelon",
    name: "Watermelon",
    category: "Supreme",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwhKMvqBBKgT0ElymdYKBiG3Q6OKpq00urpg&s",
    description: "Refreshing fruit perfect for summer",
    basePrice: 200,
  },
  {
    id: "blueberry",
    name: "Blueberry",
    category: "Supreme",
    imageUrl: "https://cdn.zeptonow.com/production/tr:w-640,ar-2858-2858,pr-true,f-auto,q-80/cms/product_variant/98f6c356-920f-469e-82e7-388bd6f6162e.jpg",
    description: "Tiny berries packed with antioxidants",
    basePrice: 220,
  },
  {
    id: "kiwi",
    name: "Kiwi",
    category: "Supreme",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwQjAfVMSv0rvTIJl97anIxiSC29qJZKjXSg&s",
    description: "Tart and sweet with a tropical twist",
    basePrice: 140,
  },
];

// Mock toppings data (you can ignore if not used in fruit store)
const toppingsOptions: Topping[] = [
  { id: "extra_cheese", name: "Extra Cheese", price: 50 },
  { id: "sausage", name: "Sausage", price: 70 },
  { id: "mushrooms", name: "Mushrooms", price: 40 },
  { id: "peppers", name: "Peppers", price: 35 },
];

export function getPizzas(): PizzaProduct[] {
  return pizzas;
}

export function getToppings(): Topping[] {
  return toppingsOptions;
}

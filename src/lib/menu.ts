export interface MenuItem {
  name: string
  price: string
  desc: string
  badge: string | null
  hot: boolean
}

export interface MenuCategory {
  name: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    name: "Kopi Spesial",
    items: [
      { name: "Kopi Langit Signature", price: "Rp28.000", desc: "Espresso + susu steamed + caramel drizzle", badge: "Best Seller", hot: true },
      { name: "V60 Pour Over", price: "Rp32.000", desc: "Single origin arabika, manual brew", badge: null, hot: false },
      { name: "Espresso Tonic", price: "Rp26.000", desc: "Double shot espresso + tonic water + lemon", badge: "Favorit", hot: false },
      { name: "Cappuccino Classic", price: "Rp24.000", desc: "Espresso + steamed milk + foam art", badge: null, hot: true },
    ],
  },
  {
    name: "Non-Kopi & Teh",
    items: [
      { name: "Chocolate Hazelnut", price: "Rp30.000", desc: "Dark chocolate + hazelnut paste + whipped cream", badge: "Best Seller", hot: true },
      { name: "Matcha Latte", price: "Rp28.000", desc: "Japanese matcha + susu segar", badge: null, hot: true },
      { name: "Lemon Tea", price: "Rp18.000", desc: "Teh hitam + lemon segar + madu", badge: null, hot: false },
      { name: "Red Velvet", price: "Rp27.000", desc: "Red velvet base + cream cheese foam", badge: null, hot: false },
    ],
  },
  {
    name: "Makanan",
    items: [
      { name: "Nasi Goreng Kopi Langit", price: "Rp35.000", desc: "Nasi goreng spesial dengan topping ayam suwir + telur", badge: "Best Seller", hot: true },
      { name: "Pisang Goreng Crispy", price: "Rp15.000", desc: "Pisang kepok + tepung renyah + coklat keju", badge: "Favorit", hot: true },
      { name: "Kentang Goreng", price: "Rp18.000", desc: "Kentang segar + bumbu rahasia", badge: null, hot: true },
      { name: "Roti Bakar Coklat", price: "Rp20.000", desc: "Roti tebal + coklat meleleh + kacang", badge: null, hot: true },
    ],
  },
]

// Mock Categories
export const categories = [
  { id: 1, name: "Vegetables", icon: "🥦", subcategories: ["Leafy Greens", "Root Vegetables", "Organic"] },
  { id: 2, name: "Meat & Fish", icon: "🥩", subcategories: ["Chicken", "Mutton"] },
  { id: 3, name: "Snacks", icon: "🍿", subcategories: ["Chips", "Biscuits", "Nuts", "Chocolates"] },
];

// Mock Products
export const products = [
  // Vegetables
  {
    id: 1,
    name: "Baby Spinach",
    price: 0.60,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop",
    rating: 4.3,
    reviews: 89,
    inStock: true,
  },
  {
    id: 2,
    name: "Potato",
    price: 0.80,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1518977676405-d054f037e35f?w=300&h=300&fit=crop",
    rating: 4.2,
    reviews: 112,
    inStock: true,
  },
  {
    id: 3,
    name: "Cauliflower",
    price: 1.50,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1568584711271-6bf7efa2dc37?w=300&h=300&fit=crop",
    rating: 4.1,
    reviews: 74,
    inStock: true,
  },
  {
    id: 4,
    name: "Carrots",
    price: 0.99,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=300&fit=crop",
    rating: 4.4,
    reviews: 102,
    inStock: true,
  },
  // Meat & Fish
  {
    id: 5,
    name: "Chicken Masala",
    price: 6.99,
    category: "Meat & Fish",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&h=300&fit=crop",
    rating: 4.7,
    reviews: 201,
    inStock: true,
  },
  {
    id: 6,
    name: "Mutton Masala",
    price: 9.99,
    category: "Meat & Fish",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=300&h=300&fit=crop",
    rating: 4.6,
    reviews: 154,
    inStock: true,
  },
  {
    id: 7,
    name: "Chicken Piece",
    price: 5.99,
    category: "Meat & Fish",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d11d36?w=300&h=300&fit=crop",
    rating: 4.5,
    reviews: 189,
    inStock: true,
  },
  {
    id: 8,
    name: "Mutton Piece",
    price: 8.99,
    category: "Meat & Fish",
    image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=300&h=300&fit=crop",
    rating: 4.4,
    reviews: 136,
    inStock: true,
  },
  // Snacks
  {
    id: 13,
    name: "Potato Chips",
    price: 2.49,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop",
    rating: 4.2,
    reviews: 145,
    inStock: true,
  },
  {
    id: 24,
    name: "Mixed Nuts",
    price: 4.99,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=300&h=300&fit=crop",
    rating: 4.6,
    reviews: 217,
    inStock: true,
  },
  {
    id: 25,
    name: "Dark Chocolate",
    price: 3.49,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300&h=300&fit=crop",
    rating: 4.8,
    reviews: 389,
    inStock: true,
  },
  {
    id: 26,
    name: "Ice Cream",
    price: 3.99,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=300&fit=crop",
    rating: 4.7,
    reviews: 284,
    inStock: true,
  },
];

// Mock Banner data
export const banners = [
  {
    id: 1,
    title: "Fresh Groceries Delivered to Your Door",
    subtitle: "Order fresh produce and get it delivered fast",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=400&fit=crop",
    ctaText: "Shop Now",
    bgColor: "#e8f5e9",
  },
];

// Mock API functions
export const fetchProducts = (category = null, search = "") => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...products];
      if (category && category !== "All") {
        filtered = filtered.filter((p) => p.category === category);
      }
      if (search) {
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        );
      }
      resolve(filtered);
    }, 300);
  });
};

export const fetchProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === parseInt(id)) || null);
    }, 200);
  });
};

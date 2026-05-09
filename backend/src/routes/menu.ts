import express from "express";

const router = express.Router();

// Sample categories
const categories = [
  { _id: "1", name: "Kopi", icon: "☕" },
  { _id: "2", name: "Makanan", icon: "🍽️" },
  { _id: "3", name: "Minuman", icon: "🥤" },
  { _id: "4", name: "Dessert", icon: "🍰" },
];

// Sample menu items
const menuItems = [
  {
    _id: "1",
    name: "Espresso",
    description: "Kopi murni dengan shot espresso premium",
    price: 18000,
    category: "1",
    image: "☕",
    available: true,
  },
  {
    _id: "2",
    name: "Cappuccino",
    description: "Kopi dengan susu dan busa yang sempurna",
    price: 22000,
    category: "1",
    image: "🥛",
    available: true,
  },
  {
    _id: "3",
    name: "Iced Caramel Latte",
    description: "Latte dingin dengan sirup karamel manis",
    price: 25000,
    category: "1",
    image: "🧊",
    available: true,
  },
  {
    _id: "4",
    name: "Roti Bakar",
    description: "Roti bakar dengan selai dan butter",
    price: 15000,
    category: "2",
    image: "🍞",
    available: true,
  },
  {
    _id: "5",
    name: "Nasi Goreng",
    description: "Nasi goreng dengan telur dan sayuran",
    price: 28000,
    category: "2",
    image: "🍚",
    available: true,
  },
  {
    _id: "6",
    name: "Mie Goreng",
    description: "Mie goreng dengan protein pilihan",
    price: 26000,
    category: "2",
    image: "🍜",
    available: true,
  },
  {
    _id: "7",
    name: "Fresh Juice",
    description: "Jus buah segar pilihan Anda",
    price: 20000,
    category: "3",
    image: "🧃",
    available: true,
  },
  {
    _id: "8",
    name: "Tiramisu",
    description: "Kue tiramisu lezat dengan layering sempurna",
    price: 35000,
    category: "4",
    image: "🍰",
    available: true,
  },
];

// Get all categories
router.get("/categories", (req, res) => {
  res.json(categories);
});

// Get menu items
router.get("/items", (req, res) => {
  const { categoryId } = req.query;
  let items = menuItems;

  if (categoryId) {
    items = items.filter((item) => item.category === categoryId);
  }

  res.json(items);
});

// Get item detail
router.get("/items/:id", (req, res) => {
  const item = menuItems.find((m) => m._id === req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.json(item);
});

export default router;

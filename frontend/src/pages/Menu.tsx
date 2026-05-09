import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, ArrowLeft, ChevronRight } from "lucide-react";
import { MenuItem, Category } from "@/types";

// Sample data - akan diganti dengan API call
const SAMPLE_CATEGORIES: Category[] = [
  { _id: "1", name: "Kopi", icon: "☕" },
  { _id: "2", name: "Makanan", icon: "🍽️" },
  { _id: "3", name: "Minuman", icon: "🥤" },
  { _id: "4", name: "Dessert", icon: "🍰" },
];

const SAMPLE_ITEMS: MenuItem[] = [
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

interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export default function Menu() {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>("1");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${tableId}`);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [tableId]);

  const filteredItems = SAMPLE_ITEMS.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find((ci) => ci.item._id === item._id);
    let newCart: CartItem[];

    if (existingItem) {
      newCart = cart.map((ci) =>
        ci.item._id === item._id
          ? { ...ci, quantity: ci.quantity + quantity }
          : ci,
      );
    } else {
      newCart = [...cart, { item, quantity, notes }];
    }

    setCart(newCart);
    localStorage.setItem(`cart_${tableId}`, JSON.stringify(newCart));
    setShowDetail(false);
    setQuantity(1);
    setNotes("");
  };

  const cartTotal = cart.reduce(
    (sum, ci) => sum + ci.item.price * ci.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-coffee to-coffee/80 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate("/")}
              className="hover:bg-white/20 p-2 rounded-lg transition"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="text-center">
              <h1 className="text-2xl font-bold">Menu</h1>
              <p className="text-sm text-coffee/80">Meja: {tableId}</p>
            </div>
            <button
              onClick={() => navigate(`/cart/${tableId}`)}
              className="relative hover:bg-white/20 p-2 rounded-lg transition"
            >
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 border-0 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white sticky top-16 z-20 shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 overflow-x-auto flex gap-3 py-3">
          {SAMPLE_CATEGORIES.map((cat) => (
            <button
              key={cat._id}
              onClick={() => {
                setActiveCategory(cat._id);
                setSearchQuery("");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition ${
                activeCategory === cat._id
                  ? "bg-coffee text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span>{cat.icon}</span>
              <span className="font-medium">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">Tidak ada item ditemukan</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <button
                key={item._id}
                onClick={() => {
                  setSelectedItem(item);
                  setShowDetail(true);
                }}
                className="card group hover:scale-105 transform transition-all text-left overflow-hidden"
              >
                <div className="aspect-square bg-gradient-to-br from-latte/20 to-coffee/10 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                  {item.image}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-coffee mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-coffee">
                      Rp {item.price.toLocaleString("id-ID")}
                    </span>
                    <ChevronRight size={20} className="text-coffee/60" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {showDetail && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50 animate-fadeIn">
          <div className="w-full bg-white rounded-t-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-5xl mb-3">{selectedItem.image}</div>
                <h2 className="text-3xl font-bold text-coffee">
                  {selectedItem.name}
                </h2>
              </div>
              <button
                onClick={() => {
                  setShowDetail(false);
                  setQuantity(1);
                  setNotes("");
                }}
                className="text-2xl text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-600 mb-6 text-lg">
              {selectedItem.description}
            </p>

            <div className="bg-coffee/10 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Harga</p>
              <p className="text-3xl font-bold text-coffee">
                Rp {selectedItem.price.toLocaleString("id-ID")}
              </p>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-coffee mb-3">Jumlah</p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-latte w-12 h-12 rounded-lg font-bold text-lg hover:bg-latte/80 transition"
                >
                  -
                </button>
                <span className="text-2xl font-bold w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-latte w-12 h-12 rounded-lg font-bold text-lg hover:bg-latte/80 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-coffee mb-3">
                Catatan (opsional)
              </p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: tanpa gula, extra panas..."
                className="input-field resize-none h-24"
              />
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(selectedItem)}
              className="w-full btn-primary py-4 text-lg font-bold"
            >
              Tambah ke Keranjang - Rp{" "}
              {(selectedItem.price * quantity).toLocaleString("id-ID")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

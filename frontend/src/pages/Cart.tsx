import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { MenuItem } from "@/types";

interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export default function Cart() {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${tableId}`);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [tableId]);

  const updateCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem(`cart_${tableId}`, JSON.stringify(updatedCart));
  };

  const removeItem = (itemId: string) => {
    const newCart = cart.filter((ci) => ci.item._id !== itemId);
    updateCart(newCart);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }
    const newCart = cart.map((ci) =>
      ci.item._id === itemId ? { ...ci, quantity: newQuantity } : ci,
    );
    updateCart(newCart);
  };

  const subtotal = cart.reduce(
    (sum, ci) => sum + ci.item.price * ci.quantity,
    0,
  );
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  const handleCheckout = () => {
    navigate(`/checkout/${tableId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white pb-40">
      {/* Header */}
      <div className="bg-gradient-to-r from-coffee to-coffee/80 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(`/menu/${tableId}`)}
            className="hover:bg-white/20 p-2 rounded-lg transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">Keranjang</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Keranjang Kosong
            </h2>
            <p className="text-gray-600 mb-6">Mulai tambahkan item dari menu</p>
            <button
              onClick={() => navigate(`/menu/${tableId}`)}
              className="btn-primary"
            >
              Lihat Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-3 mb-8">
              {cart.map((cartItem) => (
                <div
                  key={cartItem.item._id}
                  className="card p-4 flex items-start gap-4 hover:shadow-md transition"
                >
                  {/* Item Image */}
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-latte/20 to-coffee/10 rounded-lg flex items-center justify-center text-4xl">
                    {cartItem.item.image}
                  </div>

                  {/* Item Details */}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-coffee">
                      {cartItem.item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {cartItem.item.description}
                    </p>
                    {cartItem.notes && (
                      <p className="text-xs text-gray-500 italic mb-2">
                        Catatan: {cartItem.notes}
                      </p>
                    )}
                    <p className="font-semibold text-coffee">
                      Rp {cartItem.item.price.toLocaleString("id-ID")}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-3">
                    <div className="flex items-center gap-2 bg-latte/20 rounded-lg p-1">
                      <button
                        onClick={() =>
                          updateQuantity(
                            cartItem.item._id,
                            cartItem.quantity - 1,
                          )
                        }
                        className="hover:bg-latte/50 p-1 rounded transition"
                      >
                        <Minus size={16} className="text-coffee" />
                      </button>
                      <span className="w-6 text-center font-bold text-coffee">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            cartItem.item._id,
                            cartItem.quantity + 1,
                          )
                        }
                        className="hover:bg-latte/50 p-1 rounded transition"
                      >
                        <Plus size={16} className="text-coffee" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500">Subtotal</p>
                      <p className="font-bold text-coffee">
                        Rp{" "}
                        {(
                          cartItem.item.price * cartItem.quantity
                        ).toLocaleString("id-ID")}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(cartItem.item._id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping Button */}
            <button
              onClick={() => navigate(`/menu/${tableId}`)}
              className="w-full btn-secondary mb-6"
            >
              Lanjut Berbelanja
            </button>

            {/* Order Summary */}
            <div className="card p-6 space-y-3 mb-6 bg-gradient-to-br from-cream to-white">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-gray-600 mb-3">
                  <span>Pajak (10%)</span>
                  <span>Rp {tax.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-bold text-lg text-coffee">
                    Total Pembayaran
                  </span>
                  <span className="text-2xl font-bold text-coffee">
                    Rp {total.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center gap-2 sticky bottom-6"
            >
              <ShoppingCart size={24} />
              Lanjut ke Pembayaran
            </button>
          </>
        )}
      </div>
    </div>
  );
}

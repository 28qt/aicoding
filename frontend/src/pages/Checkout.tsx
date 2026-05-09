import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Banknote,
  Smartphone,
} from "lucide-react";
import { MenuItem } from "@/types";

interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

type PaymentMethod = "cash" | "card" | "qr" | null;

export default function Checkout() {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${tableId}`);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [tableId]);

  const subtotal = cart.reduce(
    (sum, ci) => sum + ci.item.price * ci.quantity,
    0,
  );
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Pilih metode pembayaran");
      return;
    }

    if (!customerName) {
      alert("Masukkan nama");
      return;
    }

    setIsProcessing(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create order
    const orderId = `ORD-${Date.now()}`;
    const order = {
      id: orderId,
      tableId,
      cart,
      subtotal,
      tax,
      total,
      paymentMethod,
      customerName,
      customerPhone,
      timestamp: new Date().toISOString(),
      status: "pending",
    };

    // Save order
    localStorage.setItem(`order_${orderId}`, JSON.stringify(order));
    localStorage.removeItem(`cart_${tableId}`);

    setIsProcessing(false);
    navigate(`/confirmation/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-coffee to-coffee/80 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(`/cart/${tableId}`)}
            className="hover:bg-white/20 p-2 rounded-lg transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">Pembayaran</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 pb-40">
        {/* Customer Info */}
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-bold text-coffee mb-4">
            Informasi Pelanggan
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-coffee mb-2">
                Nama *
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama Anda"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-coffee mb-2">
                No. Telepon (opsional)
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+62 812 3456 7890"
                className="input-field"
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
              <span className="text-lg">ℹ️</span>
              <p className="text-sm text-blue-900">
                Meja Anda: <span className="font-bold">{tableId}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-bold text-coffee mb-4">
            Ringkasan Pesanan
          </h2>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {cart.map((cartItem) => (
              <div
                key={cartItem.item._id}
                className="flex justify-between items-start pb-3 border-b last:border-b-0"
              >
                <div className="flex-1">
                  <p className="font-semibold text-coffee">
                    {cartItem.item.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {cartItem.quantity}x Rp{" "}
                    {cartItem.item.price.toLocaleString("id-ID")}
                  </p>
                  {cartItem.notes && (
                    <p className="text-xs text-gray-500 italic">
                      {cartItem.notes}
                    </p>
                  )}
                </div>
                <p className="font-bold text-coffee ml-4">
                  Rp{" "}
                  {(cartItem.item.price * cartItem.quantity).toLocaleString(
                    "id-ID",
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>Rp {subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-3">
              <span>Pajak (10%)</span>
              <span>Rp {tax.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between items-end bg-coffee/5 p-3 rounded-lg">
              <span className="font-bold text-lg text-coffee">
                Total Pembayaran
              </span>
              <span className="text-2xl font-bold text-coffee">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-bold text-coffee mb-4">
            Metode Pembayaran
          </h2>
          <div className="space-y-3">
            {/* Cash */}
            <button
              onClick={() => setPaymentMethod("cash")}
              className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                paymentMethod === "cash"
                  ? "border-coffee bg-coffee/5"
                  : "border-gray-200 hover:border-coffee/30"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "cash"
                    ? "border-coffee bg-coffee"
                    : "border-gray-300"
                }`}
              >
                {paymentMethod === "cash" && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <Banknote size={24} className="text-coffee" />
              <div className="text-left flex-1">
                <p className="font-semibold text-coffee">Tunai</p>
                <p className="text-xs text-gray-600">Bayar di tempat</p>
              </div>
              {paymentMethod === "cash" && (
                <CheckCircle size={20} className="text-green-500" />
              )}
            </button>

            {/* Card */}
            <button
              onClick={() => setPaymentMethod("card")}
              className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                paymentMethod === "card"
                  ? "border-coffee bg-coffee/5"
                  : "border-gray-200 hover:border-coffee/30"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "card"
                    ? "border-coffee bg-coffee"
                    : "border-gray-300"
                }`}
              >
                {paymentMethod === "card" && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <CreditCard size={24} className="text-coffee" />
              <div className="text-left flex-1">
                <p className="font-semibold text-coffee">Kartu Kredit/Debit</p>
                <p className="text-xs text-gray-600">Visa, Mastercard, dll</p>
              </div>
              {paymentMethod === "card" && (
                <CheckCircle size={20} className="text-green-500" />
              )}
            </button>

            {/* QR Code */}
            <button
              onClick={() => setPaymentMethod("qr")}
              className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-3 ${
                paymentMethod === "qr"
                  ? "border-coffee bg-coffee/5"
                  : "border-gray-200 hover:border-coffee/30"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "qr"
                    ? "border-coffee bg-coffee"
                    : "border-gray-300"
                }`}
              >
                {paymentMethod === "qr" && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <Smartphone size={24} className="text-coffee" />
              <div className="text-left flex-1">
                <p className="font-semibold text-coffee">QRIS</p>
                <p className="text-xs text-gray-600">OVO, Dana, GCash, dll</p>
              </div>
              {paymentMethod === "qr" && (
                <CheckCircle size={20} className="text-green-500" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full py-4 rounded-lg font-bold text-lg transition sticky bottom-6 ${
            isProcessing
              ? "bg-gray-400 text-gray-600 cursor-not-allowed"
              : "btn-primary"
          }`}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Memproses...
            </span>
          ) : (
            `Konfirmasi Pembayaran - Rp ${total.toLocaleString("id-ID")}`
          )}
        </button>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Check, Home, Clock, MapPin, Receipt } from "lucide-react";

interface Order {
  id: string;
  tableId: string;
  cart: any[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  customerName: string;
  customerPhone?: string;
  timestamp: string;
  status: string;
}

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem(`order_${orderId}`);
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, [orderId]);

  const getPaymentMethodLabel = (method: string) => {
    const methods: { [key: string]: string } = {
      cash: "Tunai",
      card: "Kartu Kredit/Debit",
      qr: "QRIS",
    };
    return methods[method] || method;
  };

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-cream to-white">
        <div className="text-center">
          <p className="text-xl text-gray-600">Pesanan tidak ditemukan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-cream to-white pb-24">
      {/* Success Header */}
      <div className="bg-gradient-to-b from-green-500 to-green-400 text-white relative pb-16">
        <div className="max-w-4xl mx-auto px-4 pt-8 pb-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center animate-pulse">
              <Check size={48} className="text-green-500" strokeWidth={3} />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Pesanan Diterima!</h1>
          <p className="text-green-100">Pesanan Anda telah berhasil diproses</p>
        </div>

        {/* Order Number */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 text-center border border-white/30">
            <p className="text-xs text-green-100 mb-1">Nomor Pesanan</p>
            <p className="text-2xl font-bold">{order.id}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        {/* Order Details */}
        <div className="card p-6 mb-6 shadow-lg">
          <h2 className="text-lg font-bold text-coffee mb-4">Detail Pesanan</h2>

          <div className="space-y-4 mb-6">
            {/* Customer Info */}
            <div className="flex items-start gap-3 pb-4 border-b">
              <MapPin size={20} className="text-coffee mt-1" />
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Meja
                </p>
                <p className="text-lg font-bold text-coffee">{order.tableId}</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-3 pb-4 border-b">
              <Clock size={20} className="text-coffee mt-1" />
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Waktu Pesanan
                </p>
                <p className="text-lg font-bold text-coffee">
                  {new Date(order.timestamp).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            {/* Customer Name */}
            <div className="flex items-start gap-3 pb-4 border-b">
              <span className="text-lg">👤</span>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Nama Pelanggan
                </p>
                <p className="text-lg font-bold text-coffee">
                  {order.customerName}
                </p>
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex items-start gap-3">
              <span className="text-lg">💳</span>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Metode Pembayaran
                </p>
                <p className="text-lg font-bold text-coffee">
                  {getPaymentMethodLabel(order.paymentMethod)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Items Ordered */}
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-bold text-coffee mb-4">
            Item yang Dipesan
          </h2>
          <div className="space-y-3">
            {order.cart.map((item) => (
              <div
                key={item.item._id}
                className="flex justify-between items-center pb-3 border-b last:border-b-0"
              >
                <div className="flex-1">
                  <p className="font-semibold text-coffee">{item.item.name}</p>
                  <p className="text-xs text-gray-600">
                    {item.quantity}x Rp{" "}
                    {item.item.price.toLocaleString("id-ID")}
                  </p>
                  {item.notes && (
                    <p className="text-xs text-gray-500 italic">
                      Catatan: {item.notes}
                    </p>
                  )}
                </div>
                <p className="font-bold text-coffee">
                  Rp {(item.item.price * item.quantity).toLocaleString("id-ID")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="card p-6 mb-6 bg-gradient-to-br from-coffee/5 to-latte/5">
          <h2 className="text-lg font-bold text-coffee mb-4">
            Ringkasan Pembayaran
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>Rp {order.subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-3">
              <span>Pajak (10%)</span>
              <span>Rp {order.tax.toLocaleString("id-ID")}</span>
            </div>
            <div className="border-t-2 border-gray-200 pt-3 flex justify-between items-center">
              <span className="font-bold text-lg text-coffee">
                Total Pembayaran
              </span>
              <span className="text-2xl font-bold text-coffee">
                Rp {order.total.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6 flex gap-3">
          <span className="text-2xl">ℹ️</span>
          <div>
            <p className="font-semibold text-blue-900 mb-1">Status Pesanan</p>
            <p className="text-sm text-blue-800">
              Pesanan Anda sedang disiapkan oleh chef kami. Kami akan
              memberitahu ketika makanan siap disajikan. Estimasi waktu: 15-20
              menit.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 sticky bottom-6">
          <button
            onClick={() => navigate("/")}
            className="w-full btn-primary py-3 font-bold flex items-center justify-center gap-2"
          >
            <Home size={20} />
            Kembali ke Beranda
          </button>
          <button
            className="w-full btn-secondary py-3 font-bold flex items-center justify-center gap-2"
            onClick={() => {
              // Print receipt
              window.print();
            }}
          >
            <Receipt size={20} />
            Cetak Struk
          </button>
        </div>
      </div>
    </div>
  );
}

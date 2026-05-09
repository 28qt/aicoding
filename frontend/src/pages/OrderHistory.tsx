import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, DollarSign } from "lucide-react";

interface Order {
  id: string;
  tableId: string;
  total: number;
  timestamp: string;
  status: string;
  paymentMethod: string;
}

export default function OrderHistory() {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load all orders for this table from localStorage
    const allOrders: Order[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith("order_")) {
        const order = JSON.parse(localStorage.getItem(key) || "{}");
        if (order.tableId === tableId) {
          allOrders.push(order);
        }
      }
    }
    allOrders.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
    setOrders(allOrders);
  }, [tableId]);

  const getStatusBadge = (status: string) => {
    const badges: { [key: string]: string } = {
      pending: "bg-yellow-100 text-yellow-800",
      preparing: "bg-blue-100 text-blue-800",
      ready: "bg-green-100 text-green-800",
      served: "bg-purple-100 text-purple-800",
      completed: "bg-gray-100 text-gray-800",
    };
    return badges[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-coffee to-coffee/80 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(`/menu/${tableId}`)}
            className="hover:bg-white/20 p-2 rounded-lg transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">Riwayat Pesanan</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Belum Ada Pesanan
            </h2>
            <p className="text-gray-600 mb-6">
              Anda belum memiliki pesanan di meja ini
            </p>
            <button
              onClick={() => navigate(`/menu/${tableId}`)}
              className="btn-primary"
            >
              Mulai Pesan
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="card p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-coffee mb-1">
                      {order.id}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} />
                      <span>
                        {new Date(order.timestamp).toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex items-end justify-between pt-4 border-t">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">
                      Metode: {order.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <DollarSign size={18} className="text-coffee" />
                    <span className="text-2xl font-bold text-coffee">
                      {order.total.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

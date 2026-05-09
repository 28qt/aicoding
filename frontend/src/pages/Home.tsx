import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QrCode, Menu, Clock } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const [showManualInput, setShowManualInput] = useState(false);
  const [tableNumber, setTableNumber] = useState("");

  const handleScanQR = () => {
    navigate("/scanner");
  };

  const handleManualEntry = () => {
    if (tableNumber.trim()) {
      navigate(`/menu/${tableNumber.trim()}`);
      setTableNumber("");
      setShowManualInput(false);
    }
  };

  const handleQuickOrder = (tableId: string) => {
    navigate(`/menu/${tableId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-coffee/10 via-cream to-latte/10 p-4 md:p-8">
      {/* Header */}
      <div className="text-center mb-12 mt-8">
        <div className="inline-block text-5xl md:text-6xl mb-4">☕</div>
        <h1 className="text-4xl md:text-5xl font-bold text-coffee mb-2">
          CafeFlow
        </h1>
        <p className="text-lg text-gray-600">
          Pesan dengan mudah, nikmati dengan santai
        </p>
      </div>

      {/* Main Actions */}
      <div className="max-w-2xl mx-auto space-y-4 mb-12">
        {/* QR Scanner */}
        <button
          onClick={handleScanQR}
          className="w-full card p-6 md:p-8 hover:shadow-xl transition-all duration-300 active:scale-95 bg-gradient-to-r from-coffee to-coffee/80 text-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <QrCode size={40} />
              <div className="text-left">
                <h2 className="text-xl md:text-2xl font-bold">Scan QR Code</h2>
                <p className="text-coffee/80">Identifikasi meja Anda</p>
              </div>
            </div>
            <div className="text-3xl">→</div>
          </div>
        </button>

        {/* Manual Table Entry */}
        <button
          onClick={() => setShowManualInput(!showManualInput)}
          className="w-full card p-6 md:p-8 hover:shadow-xl transition-all duration-300 active:scale-95 bg-gradient-to-r from-latte to-latte/80 text-coffee"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Menu size={40} />
              <div className="text-left">
                <h2 className="text-xl md:text-2xl font-bold">
                  Input Nomor Meja
                </h2>
                <p className="text-coffee/70">Masukkan manual</p>
              </div>
            </div>
            <div className="text-3xl">→</div>
          </div>
        </button>
      </div>

      {/* Manual Input Form */}
      {showManualInput && (
        <div className="max-w-2xl mx-auto mb-12 card p-6 md:p-8 animate-fadeIn">
          <label className="block text-sm font-semibold text-coffee mb-3">
            Nomor Meja
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="Contoh: T1, T2, T3..."
              className="input-field flex-1"
              onKeyPress={(e) => e.key === "Enter" && handleManualEntry()}
            />
            <button onClick={handleManualEntry} className="btn-primary">
              Lanjut
            </button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-4">
          Akses Cepat
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["T1", "T2", "T3", "T4"].map((table) => (
            <button
              key={table}
              onClick={() => handleQuickOrder(table)}
              className="card p-4 text-center hover:shadow-md transition-all hover:bg-coffee hover:text-white group"
            >
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                🪑
              </div>
              <p className="font-semibold text-sm">{table}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-2xl mx-auto mt-12 text-center text-sm text-gray-500">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Clock size={16} />
          <span>Buka setiap hari 08:00 - 22:00</span>
        </div>
        <p>© 2024 CafeFlow. Nikmati pengalaman berbelanja terbaik Anda.</p>
      </div>
    </div>
  );
}

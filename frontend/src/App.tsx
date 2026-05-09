import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import QRScanner from "./pages/QRScanner";
import OrderHistory from "./pages/OrderHistory";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-latte/20">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scanner" element={<QRScanner />} />
        <Route path="/menu/:tableId" element={<Menu />} />
        <Route path="/cart/:tableId" element={<Cart />} />
        <Route path="/checkout/:tableId" element={<Checkout />} />
        <Route path="/confirmation/:orderId" element={<OrderConfirmation />} />
        <Route path="/history/:tableId" element={<OrderHistory />} />
      </Routes>
    </div>
  );
}

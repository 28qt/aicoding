export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  preparationTime?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Order {
  _id: string;
  tableId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: "pending" | "preparing" | "ready" | "served" | "completed";
  paymentStatus: "unpaid" | "paid";
  paymentMethod?: "cash" | "card" | "qr";
  createdAt: string;
  completedAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface Table {
  _id: string;
  tableNumber: number;
  capacity: number;
  qrCode: string;
  status: "available" | "occupied";
}

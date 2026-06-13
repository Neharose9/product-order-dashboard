

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getOrders } from "../api/orderApi";

type Order = {
  id: string;
  customer: string;
  amount: string;
  status: string;
};

type OrderContextType = {
  orders: Order[];

  updateOrderStatus: (
    id: string,
    status: string
  ) => void;
};

const OrderContext =
  createContext<OrderContextType | null>(null);

export function OrderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
  };

  const updateOrderStatus = (
    id: string,
    status: string
  ) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
}
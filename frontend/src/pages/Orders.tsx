import MainLayout from "../layouts/MainLayout";
import OrderTable from "../components/orders/OrderTable";
import { useOrders } from "../context/OrderContext";
import { useState } from "react";

export default function Orders() {
  const { orders } = useOrders();

  const [statusFilter, setStatusFilter] =
    useState("All Orders");

  const filteredOrders =
    statusFilter === "All Orders"
      ? orders
      : orders.filter(
          (order) => order.status === statusFilter
        );

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Orders
        </h1>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="border rounded-lg p-2 bg-white"
        >
          <option>All Orders</option>
          <option>Pending</option>
          <option>Processing</option>
          <option>Delivered</option>
        </select>
      </div>
<p className="text-gray-600 mb-4">
  Showing {filteredOrders.length} order(s)
</p>
      <OrderTable orders={filteredOrders} />
    </MainLayout>
  );
}
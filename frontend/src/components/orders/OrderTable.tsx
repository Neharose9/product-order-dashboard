
import { useState } from "react";
import OrderDetails from "./OrderDetails";
import { useOrders } from "../../context/OrderContext";

type Order = {
  id: string;
  customer: string;
  amount: string;
  status: string;
};

type OrderTableProps = {
  orders: Order[];
};

export default function OrderTable({
  orders,
}: OrderTableProps) {
  const [selectedOrder, setSelectedOrder] =
    useState<any>(null);

  const { updateOrderStatus } =
    useOrders();

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4 text-left">
              Order ID
            </th>
            <th className="p-4 text-left">
              Customer
            </th>
            <th className="p-4 text-left">
              Amount
            </th>
            <th className="p-4 text-left">
              Status
            </th>
            <th className="p-4 text-left">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="p-4">
                {order.id}
              </td>

              <td className="p-4">
                {order.customer}
              </td>

              <td className="p-4">
                {order.amount}
              </td>

              <td className="p-4">
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateOrderStatus(
                      order.id,
                      e.target.value
                    )
                  }
                  className="border rounded px-2 py-1"
                >
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>Delivered</option>
                </select>
              </td>

              <td className="p-4">
                <button
                  onClick={() =>
                    setSelectedOrder(order)
                  }
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() =>
            setSelectedOrder(null)
          }
        />
      )}
    </div>
  );
}
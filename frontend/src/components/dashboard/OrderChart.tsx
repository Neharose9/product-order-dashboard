import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useOrders } from "../../context/OrderContext";

const COLORS = [
  "#facc15",
  "#3b82f6",
  "#22c55e",
];

export default function OrderChart() {
  const { orders } = useOrders();

  const data = [
    {
      name: "Pending",
      value: orders.filter(
        (o) => o.status === "Pending"
      ).length,
    },
    {
      name: "Processing",
      value: orders.filter(
        (o) => o.status === "Processing"
      ).length,
    },
    {
      name: "Delivered",
      value: orders.filter(
        (o) => o.status === "Delivered"
      ).length,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">
        Order Distribution
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
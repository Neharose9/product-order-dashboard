
import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/dashboard/StatCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import OrderChart from "../components/dashboard/OrderChart";
import { useProducts } from "../context/ProductContext";

export default function Dashboard() {
    const { products } = useProducts();

const totalProducts = products.length;

const activeProducts = products.filter(
  (p) => p.status === "Active"
).length;

const lowStockProducts = products.filter(
  (p) => p.stock < 10 || p.status === "Low Stock"
).length;
  return (
    <MainLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">
          Dashboard Overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 space-y-8">
       
          <StatCard
  title="Total Products"
  value={totalProducts.toString()}
/>

<StatCard
  title="Active Products"
  value={activeProducts.toString()}
/>

<StatCard
  title="Low Stock Items"
  value={lowStockProducts.toString()}
/>
          <StatCard title="Revenue" value="₹25,500" />
       
        </div>
           <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
  <RevenueChart />
  <OrderChart />
</div>
      </div>
    </MainLayout>
  );
}
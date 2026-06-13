import MainLayout from "../layouts/MainLayout";
import ProductTable from "../components/products/ProductTable";
import { useState } from "react";
import ProductForm from "../components/products/ProductForm";
import { useProducts } from "../context/ProductContext";

export default function Products() {
  const [showModal, setShowModal] = useState(false);

  const { products, addProduct } = useProducts();
  const [search, setSearch] = useState("");
  const filteredProducts = products.filter(
  (product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    product.sku
      .toLowerCase()
      .includes(search.toLowerCase())
);

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </button>
      </div>

      <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full p-3 border rounded-lg mb-6 bg-white"
/>

      {/* <ProductTable products={products} /> */}
      <ProductTable products={filteredProducts} />

      {showModal && (
<ProductForm
  onClose={() => setShowModal(false)}
  onSave={addProduct}
/>
)}
    </MainLayout>
  );
}
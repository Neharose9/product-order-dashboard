import { useState } from "react";
import EditProductModal from "./EditProductModal";
import { useProducts } from "../../context/ProductContext";
type Product = {
  id: number;
  name: string;
  image?: string;
  sku: string;
  stock: number;
  status: string;
};

type ProductTableProps = {
  products: Product[];
};

export default function ProductTable({
  products,
}: ProductTableProps) {
    const [selectedProduct, setSelectedProduct] =
  useState<any>(null);

const { updateProduct } = useProducts();
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">SKU</th>
            <th className="p-4 text-left">Stock</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg"
                  />
                  <span>{product.name}</span>
                </div>
              </td>

              <td className="p-4">{product.sku}</td>

              <td className="p-4">{product.stock}</td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    product.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.status}
                </span>
              </td>

              <td className="p-4 space-x-2">
                <button
  onClick={() =>
    setSelectedProduct(product)
  }
  className="bg-blue-500 hover:bg-blue-600 transition text-white px-3 py-1 rounded"
>
  Edit
</button>

                
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedProduct && (
  <EditProductModal
    product={selectedProduct}
    onClose={() =>
      setSelectedProduct(null)
    }
    onSave={(updatedData) =>
      updateProduct(
        selectedProduct.id,
        updatedData
      )
    }
  />
)}
    </div>
  );
}
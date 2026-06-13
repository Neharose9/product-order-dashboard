import { useState } from "react";

type Props = {
  product: any;
  onClose: () => void;
  onSave: (data: any) => void;
};

export default function EditProductModal({
  product,
  onClose,
  onSave,
}: Props) {
  const [name, setName] = useState(product.name);
  const [sku, setSku] = useState(product.sku);
  const [stock, setStock] = useState(product.stock);
  const [status, setStatus] = useState(product.status);

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-[400px]">
        <h2 className="text-2xl font-bold mb-4">
          Edit Product
        </h2>

        <div className="space-y-4">
          <input
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full border p-2 rounded"
          />

          <input
            value={sku}
            onChange={(e) =>
              setSku(e.target.value)
            }
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            value={stock}
            onChange={(e) =>
              setStock(Number(e.target.value))
            }
            className="w-full border p-2 rounded"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="w-full border p-2 rounded"
          >
            <option>Active</option>
            <option>Low Stock</option>
          </select>

          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="border px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                onSave({
                  name,
                  sku,
                  stock,
                  status,
                });

                onClose();
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
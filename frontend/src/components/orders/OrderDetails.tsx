type OrderDetailsProps = {
  order: {
    id: string;
    customer: string;
    amount: string;
    status: string;
  };
  onClose: () => void;
};

export default function OrderDetails({
  order,
  onClose,
}: OrderDetailsProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-[400px]">
        <h2 className="text-2xl font-bold mb-4">
          Order Details
        </h2>

        <div className="space-y-3">
          <p>
            <strong>Order ID:</strong> {order.id}
          </p>

          <p>
            <strong>Customer:</strong> {order.customer}
          </p>

          <p>
            <strong>Amount:</strong> {order.amount}
          </p>

          <p>
            <strong>Status:</strong> {order.status}
          </p>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
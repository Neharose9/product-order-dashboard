import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getProducts,
  addProduct as addProductApi,
  updateProduct as updateProductApi,
} from "../api/ProductApi";

type Product = {
  id: number;
  name: string;
  image?: string;
  sku: string;
  stock: number;
  status: string;
};

type ProductContextType = {
  products: Product[];

  addProduct: (
    product: Omit<Product, "id" | "image">
  ) => Promise<void>;

  updateProduct: (
    id: number,
    product: Omit<Product, "id" | "image">
  ) => Promise<void>;
};

const ProductContext =
  createContext<ProductContextType | null>(null);

export function ProductProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(
        "Error loading products:",
        error
      );
    }
  };

  const addProduct = async (
    product: Omit<Product, "id" | "image">
  ) => {
    try {
      await addProductApi(product);
      await loadProducts();
    } catch (error) {
      console.error(
        "Error adding product:",
        error
      );
    }
  };

  const updateProduct = async (
    id: number,
    product: Omit<Product, "id" | "image">
  ) => {
    try {
      await updateProductApi(id, product);
      await loadProducts();
    } catch (error) {
      console.error(
        "Error updating product:",
        error
      );
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider"
    );
  }

  return context;
}
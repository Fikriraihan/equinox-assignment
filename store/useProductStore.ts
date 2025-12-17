import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

interface ProductStore {
  products: Product[];
  deletedProductIds: number[];
  searchQuery: string;
  setProducts: (products: Product[]) => void;
  setSearchQuery: (query: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set) => ({
      products: [],
      deletedProductIds: [],
      searchQuery: "",
      setProducts: (products) => set({ products }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (updatedProduct) =>
        set((state) => {
          const exists = state.products.some((p) => p.id === updatedProduct.id);
          if (exists) {
            return {
              products: state.products.map((product) =>
                product.id === updatedProduct.id ? updatedProduct : product
              ),
            };
          }
          return {
            products: [updatedProduct, ...state.products],
          };
        }),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
          deletedProductIds: [...state.deletedProductIds, id],
        })),
    }),
    {
      name: "product-storage",
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? localStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            }
      ),
      partialize: (state) => ({
        products: state.products,
        deletedProductIds: state.deletedProductIds,
        searchQuery: state.searchQuery,
      }),
    }
  )
);

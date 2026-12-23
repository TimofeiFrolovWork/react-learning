import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useEffect,
  useReducer,
  useState,
} from 'react';
import { type ProductsAction, productsReducer } from './productsReducer.ts';
import type { Product } from './types.ts';

type ProductsContextValue = {
  products: Product[];
  productsDispatch: Dispatch<ProductsAction>;
  isLoading: boolean;
  error: string | null;
};

type DummyProduct = { id: number; title: string; price: number; stock: number };

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, productsDispatch] = useReducer(productsReducer, []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products');

        if (!response.ok) {
          throw new Error(`Ошибка: ${response.status}`);
        }

        const data: { products: DummyProduct[] } = await response.json();
        const loadedProducts = data.products.map((item): Product => {
          return {
            id: item.id,
            title: item.title,
            price: item.price,
            inStock: item.stock > 0,
            discount: false,
          };
        });
        if (!ignore)
          productsDispatch({ type: 'loaded', products: loadedProducts });
      } catch (e) {
        if (!ignore) setError(e instanceof Error ? e.message : 'Unknown error');
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <ProductsContext value={{ products, productsDispatch, isLoading, error }}>
      {children}
    </ProductsContext>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (context === null) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
}

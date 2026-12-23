import type { Product } from './types.ts';
import { getFinalPrice } from '../../utils/utils.ts';

export type ProductsAction =
  | { type: 'added'; product: Product }
  | { type: 'deleted'; id: number }
  | { type: 'discounted'; id: number }
  | { type: 'sortedByPrice' }
  | { type: 'loaded'; products: Product[] };

export function productsReducer(
  products: Product[],
  action: ProductsAction,
): Product[] {
  switch (action.type) {
    case 'added':
      return [...products, action.product];
    case 'deleted':
      return products.filter((product) => product.id !== action.id);
    case 'discounted':
      return products.map((product) => {
        return product.id === action.id
          ? { ...product, discount: true }
          : product;
      });
    case 'sortedByPrice':
      return [...products].sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
    case 'loaded':
      return action.products;
    default:
      return products;
  }
}

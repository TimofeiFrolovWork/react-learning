import type { Product } from '../features/products/types.ts';

export const formatPrice = (price: number) => {
  return price.toFixed(2) + ' €';
};

export function getFinalPrice(product: Product) {
  return product.discount ? product.price * 0.9 : product.price;
}

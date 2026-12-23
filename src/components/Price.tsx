import { formatPrice, getFinalPrice } from '../utils/utils.ts';
import type { Product } from '../features/products/types.ts';

export type PriceProps = {
  product: Product;
};
export function Price({ product }: PriceProps) {
  if (product.discount) {
    return (
      <>
        Price: <s style={{ color: 'red' }}>{formatPrice(product.price)}</s>{' '}
        {formatPrice(getFinalPrice(product))}
      </>
    );
  }
  return <span>{formatPrice(product.price)}</span>;
}

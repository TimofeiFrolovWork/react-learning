import type { Product } from '../features/products/types.ts';
import { Card } from './Card.tsx';
import { StockBadge } from './StockBadge.tsx';
import { Price } from './Price.tsx';
import { useCart } from '../features/cart/CartContext.tsx';
import { useProducts } from '../features/products/ProductsContext.tsx';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { productsDispatch } = useProducts();
  const { cart, cartDispatch } = useCart();

  function handleDeleteProduct(id: number) {
    productsDispatch({ type: 'deleted', id });
    cartDispatch({ type: 'productRemoved', id });
  }

  const inCartCount = cart.filter((id) => id === product.id).length;
  return (
    <li className="card">
      <Card title={`Product title: ${product.title}`}>
        <StockBadge inStock={product.inStock} />
        <Price product={product} />
        <button onClick={() => cartDispatch({ type: 'added', id: product.id })}>
          In cart
        </button>
        <button
          onClick={() => cartDispatch({ type: 'removed', id: product.id })}
          disabled={inCartCount === 0}
        >
          Remove from cart
        </button>
        <button onClick={() => handleDeleteProduct(product.id)}>
          Remove product
        </button>
        <button
          onClick={() =>
            productsDispatch({ type: 'discounted', id: product.id })
          }
        >
          Discount 10%
        </button>
        <span>{inCartCount}</span>
      </Card>
    </li>
  );
}

import { useCart } from '../features/cart/CartContext.tsx';
import { formatPrice, getFinalPrice } from '../utils/utils.ts';
import { useProducts } from '../features/products/ProductsContext.tsx';

export function Header() {
  const { products } = useProducts();
  const { cart, cartDispatch } = useCart();

  const cartSum = cart.reduce((sum, id) => {
    const product = products.find((p) => p.id === id);
    return product ? sum + getFinalPrice(product) : sum;
  }, 0);

  return (
    <div className="cart">
      <span>Cart: {cart.length}</span>
      <span>Cart total: {formatPrice(cartSum)}</span>
      <button
        className="clear-btn"
        onClick={() => cartDispatch({ type: 'cleared' })}
        disabled={cart.length === 0}
      >
        Очистить
      </button>
    </div>
  );
}

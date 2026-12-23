export type CartAction =
  | { type: 'added'; id: number }
  | { type: 'removed'; id: number }
  | { type: 'cleared' }
  | { type: 'productRemoved'; id: number };

export function cartReducer(cart: number[], action: CartAction) {
  switch (action.type) {
    case 'added':
      return [...cart, action.id];
    case 'removed': {
      const index = cart.indexOf(action.id);
      if (index === -1) return cart;
      return cart.filter((_, i) => i !== index);
    }
    case 'cleared':
      return [];
    case 'productRemoved':
      return cart.filter((id) => id !== action.id);
    default:
      return cart;
  }
}

import { createContext, use } from "react";

export interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export type CartAction =
  | { type: "added"; name: string; price: number }
  | { type: "changed"; name: string; quantity: number }
  | { type: "cleared" };

// A reducer is a pure function: old state + action = new state
export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "added": {
      const exists = items.some((item) => item.name === action.name);
      if (!exists) return [...items, { name: action.name, price: action.price, quantity: 1 }];
      return items.map((item) => (item.name === action.name ? { ...item, quantity: item.quantity + 1 } : item));
    }
    case "changed":
      return items
        .map((item) => (item.name === action.name ? { ...item, quantity: action.quantity } : item))
        .filter((item) => item.quantity > 0);
    case "cleared":
      return [];
  }
}

// Two contexts: a component that only sends actions does not render when the items change
export const CartContext = createContext<CartItem[] | null>(null);
export const CartDispatchContext = createContext<((action: CartAction) => void) | null>(null);

export function useCart() {
  const items = use(CartContext);
  if (!items) throw new Error("useCart must be used inside CartProvider");
  return items;
}

export function useCartDispatch() {
  const dispatch = use(CartDispatchContext);
  if (!dispatch) throw new Error("useCartDispatch must be used inside CartProvider");
  return dispatch;
}

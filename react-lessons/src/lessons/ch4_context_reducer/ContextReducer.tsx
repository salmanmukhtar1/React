// =====================================
// CONTEXT AND USEREDUCER
// =====================================

// WHAT YOU WILL LEARN
// - How to give data to many components without passing props
// - How to keep complex updates in one place with a reducer
// - The limits of context
//
// WHAT IS IT?
// Context makes a value available to all components below a provider.
// useReducer is like useState, but the component only says WHAT happened ({ type: "added" }), and one
// function decides how the state changes. Read cart.ts first.
//
// HOW IT WORKS
// <CartContext value={items}>        gives the value
// use(CartContext)                   reads the closest provider above
// When the value changes, ALL components that read this context render again.
//
// WHY IT MATTERS
// Good for things that many components need and that change rarely: theme, language, the current user.
//
// WHEN USESTATE, WHEN USEREDUCER?
// useState     one or two simple values
// useReducer   several values that change together, or many different updates

import { useReducer } from "react";
import type { ReactNode } from "react";
import { CartContext, CartDispatchContext, cartReducer, useCart, useCartDispatch } from "./cart";

function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext value={items}>
      <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
    </CartContext>
  );
}

const products = [
  { name: "Ball", price: 20 },
  { name: "Shirt", price: 35 },
];

function Products() {
  const dispatch = useCartDispatch();
  return (
    <section className="demo">
      <h2>Shop</h2>
      {products.map((product) => (
        <button key={product.name} onClick={() => dispatch({ type: "added", ...product })}>
          Add {product.name} (${product.price})
        </button>
      ))}
    </section>
  );
}

function Cart() {
  const items = useCart();
  const dispatch = useCartDispatch();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) return <p>Your cart is empty. Add something from the shop.</p>;

  return (
    <section className="demo">
      <h2>Cart: ${total}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            {item.name} x {item.quantity}
            <button
              aria-label={`One ${item.name} less`}
              onClick={() => dispatch({ type: "changed", name: item.name, quantity: item.quantity - 1 })}
            >
              -
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => dispatch({ type: "cleared" })}>Clear the cart</button>
    </section>
  );
}

function ContextReducer() {
  return (
    <CartProvider>
      <Products />
      <Cart />
    </CartProvider>
  );
}

export default ContextReducer;

// =====================================
// EXPECTED RESULT
// =====================================

// - Add Ball two times: one line with quantity 2, and "Cart: $40".
// - Clear the cart shows "Your cart is empty".

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Changing state in the reducer: items.push(...). Return a new array.
// - Side effects in the reducer, like fetch or Math.random(). It must be pure.
// - One big context for the full app. Every change renders everything. Split it.
// - value={{ user, setUser }} creates a new object in every render. If that is slow, use useMemo.
// - Actions like "setItems". Name what the user did: "added", "cleared".
// - Debugging: console.log(action) at the start of the reducer shows every step.

// =====================================
// EXERCISES
// =====================================

// 1. Add a "+" button next to "-".
// 2. Add an action for a discount code.
// 3. Test cartReducer without React: call it with a state and an action (ch11).

// =====================================
// CHECKLIST
// =====================================

// [ ] I can create a provider and a safe hook for it
// [ ] I can write a pure reducer
// [ ] I know which data is not good for context

import { act, renderHook } from "@testing-library/react";
import { useDebouncedValue } from "../ch3_custom_hooks/useDebouncedValue";
import { cartReducer } from "../ch4_context_reducer/cart";
import type { CartItem } from "../ch4_context_reducer/cart";

// A reducer is a pure function, so the test needs no React
describe("cartReducer", () => {
  const cart: CartItem[] = [{ name: "Ball", price: 20, quantity: 1 }];

  it("adds one more of the same product", () => {
    const result = cartReducer(cart, { type: "added", name: "Ball", price: 20 });
    expect(result).toEqual([{ name: "Ball", price: 20, quantity: 2 }]);
    expect(cart[0].quantity).toBe(1); // the old state did not change
  });

  it("removes a product with quantity 0", () => {
    expect(cartReducer(cart, { type: "changed", name: "Ball", quantity: 0 })).toEqual([]);
  });
});

// A hook needs a component. renderHook creates one for you.
describe("useDebouncedValue", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("waits before it gives the new value", () => {
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 300), {
      initialProps: { value: "a" },
    });

    rerender({ value: "ab" });
    expect(result.current).toBe("a");

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe("ab");
  });
});

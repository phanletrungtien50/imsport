import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
 } from "react";
import type { CartLine, CartState } from "../types/cart";

const STORAGE_KEY = "cart_v1";

/* ================= REDUCER ================= */
type Action =
  | { type: "ADD"; payload: CartLine }
  | { type: "REMOVE"; payload: string }
  | { type: "UPDATE_QTY"; payload: { lineId: string; qty: number } }
  | { type: "CLEAR" };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const idx = state.lines.findIndex(
        (l) => l.lineId === action.payload.lineId
      );

      if (idx >= 0) {
        const lines = [...state.lines];
        lines[idx] = {
          ...lines[idx],
          qty: lines[idx].qty + action.payload.qty,
        };
        return { lines };
      }

      return { lines: [...state.lines, action.payload] };
    }

    case "REMOVE":
      return {
        lines: state.lines.filter((l) => l.lineId !== action.payload),
      };

    case "UPDATE_QTY":
      return {
        lines: state.lines.map((l) =>
          l.lineId === action.payload.lineId
            ? { ...l, qty: action.payload.qty }
            : l
        ),
      };

    case "CLEAR":
      return { lines: [] };

    default:
      return state;
  }
}

/* ================= CONTEXT ================= */
interface CartContextValue {
  state: CartState;
  addToCart: (data: Omit<CartLine, "lineId">) => void;
  removeItem: (lineId: string) => void;
  updateQty: (lineId: string, qty: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/* ================= PROVIDER ================= */
export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });

  /* load cart */
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: CartState = JSON.parse(raw);
      parsed.lines.forEach((l) =>
        dispatch({ type: "ADD", payload: l })
      );
    }
  }, []);

  /* persist cart */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addToCart = (data: Omit<CartLine, "lineId">) => {
    const lineId = [
      data.productId,
      data.sku || "nosku",
      data.attributes?.size || "nosize",
      data.attributes?.color || "nocolor",
    ].join("-");

    dispatch({
      type: "ADD",
      payload: { ...data, lineId },
    });
  };

  const value: CartContextValue = {
    state,
    addToCart,
    removeItem: (lineId) =>
      dispatch({ type: "REMOVE", payload: lineId }),
    updateQty: (lineId, qty) =>
      dispatch({ type: "UPDATE_QTY", payload: { lineId, qty } }),
    clearCart: () => dispatch({ type: "CLEAR" }),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

/* ================= HOOK ================= */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

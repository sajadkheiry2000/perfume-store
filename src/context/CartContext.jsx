import { createContext, useContext, useEffect, useState } from "react";
import { getFromLocalStorage, saveToLocalStorage } from "../utils/localStorage";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => getFromLocalStorage("scentora_cart", []));

  useEffect(() => {
    saveToLocalStorage("scentora_cart", cartItems);
  }, [cartItems]);

  const addToCart = (product) => {
    const selectedVolume = product.selectedVolume || product.volumeOptions?.[1] || "50ml";

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.selectedVolume === selectedVolume
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && item.selectedVolume === selectedVolume
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, selectedVolume, quantity: 1 }];
    });
  };

  const removeFromCart = (productId, selectedVolume) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.id === productId && item.selectedVolume === selectedVolume))
    );
  };

  const increaseQuantity = (productId, selectedVolume) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId && item.selectedVolume === selectedVolume
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (productId, selectedVolume) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId && item.selectedVolume === selectedVolume
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

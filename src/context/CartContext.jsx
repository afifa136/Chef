import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, orderType, size) => {
    const id = `${product.id}-${size}-${orderType}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id,
          productId: product.id,
          name: product.name,
          price: product.sizes[size].price,
          size,
          orderType,
          quantity: 1,
        },
      ];
    });
  };

  const placeOrder = (items, orderType) => {
    console.log("Order placed:", items, "Type:", orderType);
    setCart((prev) =>
      prev.filter((i) => i.orderType !== orderType)
    ); // remove ordered items
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

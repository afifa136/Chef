// src/context/WishlistContext.jsx
import { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (dish) => {
    setWishlist((prev) =>
      prev.some((item) => item.id === dish.id)
        ? prev.filter((item) => item.id !== dish.id)
        : [...prev, dish]
    );
  };

  // ✅ Add this function to check if a dish is in the wishlist
  const isWishlisted = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
};

// ✅ Custom hook
export const useWishlist = () => useContext(WishlistContext);

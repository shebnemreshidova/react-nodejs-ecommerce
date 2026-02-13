import { createContext, useContext, useState } from "react";

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <CartContext.Provider value={{ showDropdown, setShowDropdown }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => useContext(CartContext);

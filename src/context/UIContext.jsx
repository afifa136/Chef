import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeOrderPanelType, setActiveOrderPanelType] = useState("All");
  const [showReceipt, setShowReceipt] = useState(null);

  return (
    <UIContext.Provider
      value={{
        isCartOpen,
        setIsCartOpen,
        activeOrderPanelType,
        setActiveOrderPanelType,
        showReceipt,
        setShowReceipt,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);

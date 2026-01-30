import { BiX } from "react-icons/bi";
import { useCart } from "../context/CartContext";
import { useUI } from "../context/UIContext";
import OrderItem from "./OrderItem";

const OrdersPanel = ({ className = "" }) => {
  const { cart, placeOrder } = useCart();
  const { setIsCartOpen, activeOrderPanelType, setActiveOrderPanelType, setShowReceipt } = useUI();

  // Get all order types currently in cart
  const availableTypes = Array.from(new Set(cart.map((i) => i.orderType)));
  if (availableTypes.length === 0) availableTypes.push("All"); // fallback

  const filteredCart =
    activeOrderPanelType === "All"
      ? cart
      : cart.filter((item) => item.orderType === activeOrderPanelType);

  const filteredSubtotal = filteredCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <aside
      className={`relative w-full sm:w-[380px] h-screen flex flex-col bg-gradient-to-b from-[#1b1a2a] to-[#12121c] overflow-hidden p-4 ${className}`}
    >
      <button
        onClick={() => setIsCartOpen(false)}
        className="absolute top-4 right-4 bg-[#1f1f2f] p-2 rounded-md z-10"
      >
        <BiX size={18} className="text-orange-500" />
      </button>

      <h3 className="text-lg font-semibold text-white mb-3">Orders</h3>

      {/* Dynamic order type buttons */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {availableTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveOrderPanelType(type)}
            className={`text-xs px-3 py-2 rounded-md border whitespace-nowrap transition ${
              activeOrderPanelType === type
                ? "bg-[#EA7C69] text-white border-[#EA7C69]"
                : "border-orange-500 text-orange-400 hover:bg-[#EA7C69] hover:text-white"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_48px_64px] text-xs text-gray-400 border-b border-white/10 pb-2 mb-3">
        <span>Item</span>
        <span className="text-center">Qty</span>
        <span className="text-right">Price</span>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4">
        {filteredCart.length === 0 ? (
          <p className="text-sm text-gray-400 text-center mt-10">
            No items for {activeOrderPanelType}
          </p>
        ) : (
          filteredCart.map((item) => (
            <OrderItem key={item.id} item={item} />
          ))
        )}
      </div>

      <div className="pt-4 mt-4 border-t border-white/10">
        <div className="flex justify-between text-sm text-white">
          <span>Discount</span>
          <span>5%</span>
        </div>
        <div className="flex justify-between mt-1 text-sm text-white">
          <span>Subtotal</span>
          <span>{filteredSubtotal.toFixed(2)} AED</span>
        </div>

        <button
          onClick={() => {
            const orderItems = [...filteredCart];
            setShowReceipt({ items: orderItems, orderType: activeOrderPanelType });
            placeOrder(orderItems, activeOrderPanelType);
            setIsCartOpen(false);
          }}
          disabled={filteredCart.length === 0 || activeOrderPanelType === "All"}
          className="w-full mt-4 py-3 rounded-lg bg-orange-500 text-white font-semibold shadow-[0_0_28px_rgba(249,115,22,0.6)] disabled:bg-gray-600 disabled:shadow-none transition"
        >
          Order {activeOrderPanelType}
        </button>
      </div>
    </aside>
  );
};

export default OrdersPanel;

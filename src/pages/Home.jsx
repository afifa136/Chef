import { useEffect, useMemo, useRef, useState } from "react";
import { useProducts } from "../context/ProductContext";
import { useCart, useUI } from "../context";

import Sidebar from "../components/Sidebar";
import DishCard from "../components/DishCard";
import OrdersPanel from "../components/OrdersPanel";
import Receipt from "../components/Recipt";
import Header from "../components/Header";
import { LABELS } from "../CONSTANTS";

const Home = () => {
  const { products } = useProducts();
  const { cart, totalItems } = useCart();
  const { isCartOpen, setIsCartOpen, showReceipt, orderType, setOrderType } = useUI();

  const [filterType, setFilterType] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // ✅ Dynamic categories from products
  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(unique)];
  }, [products]);

  const activeCategory = categories[active] || "all";

  // Transform products → dishes
  const dishes = useMemo(() => {
    return products.map((p) => {
      const sizes = [];
      const prices = {};
      const stock = {};

      Object.entries(p.sizes || {}).forEach(([size, v]) => {
        if (v.enabled && v.stock > 0) {
          sizes.push(size);
          prices[size] = Number(v.price);
          stock[size] = Number(v.stock);
        }
      });

      return {
        id: p.id,
        title: p.name,
        img: p.image,
        category: p.category,
        type: p.orderTypes?.[0]?.toLowerCase() || "all",
        sizes,
        prices,
        stock,
      };
    });
  }, [products]);

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchQuery = !query || dish.title.toLowerCase().includes(query.toLowerCase());
      const matchCategory = activeCategory === "all" || dish.category === activeCategory;
      const matchType = filterType === "all" ? true : dish.type === filterType;
      return matchQuery && matchCategory && matchType;
    });
  }, [query, activeCategory, filterType, dishes]);

  // Auto open cart when items added
  const prevCartLength = useRef(cart.length);
  useEffect(() => {
    if (cart.length > prevCartLength.current) setIsCartOpen(true);
    prevCartLength.current = cart.length;
  }, [cart.length, setIsCartOpen]);

  return (
    <>
      <div className="min-h-screen bg-black flex justify-center">
        <div className="bg-slate-900 max-w-[1600px] w-full h-screen grid grid-cols-[70px_1fr_auto]">
          <Sidebar />

          <main className="overflow-y-auto">
            <Header
              now={now}
              query={query}
              setQuery={setQuery}
              setIsCartOpen={setIsCartOpen}
              totalItems={totalItems}
              active={active}
              setActive={setActive}
              orderType={orderType}
              setOrderType={setOrderType}
              filterType={filterType}
              setFilterType={setFilterType}
            />

            <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
              {filteredDishes.length === 0 ? (
                <p className="text-gray-400">{LABELS.NO_MATCH}</p>
              ) : (
                filteredDishes.map((d) => <DishCard key={d.id} dish={d} />)
              )}
            </section>
          </main>

          {isCartOpen && <OrdersPanel />}
        </div>
      </div>

      {showReceipt && <Receipt />}
    </>
  );
};

export default Home;

import { useState, useMemo } from "react";
import { useCart, useUI } from "../context";
import { useWishlist } from "../context/WishlistContext";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

const DishCard = ({ dish }) => {
  const { cart, addToCart } = useCart();
  const { orderType } = useUI();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(null);

  const fav = isWishlisted(dish.id);

  const effectiveSize = selectedSize ?? (dish.sizes?.length ? dish.sizes[0] : null);
  const effectivePrice = dish.prices?.[effectiveSize] ?? 0;
  const effectiveBowls = dish.stock?.[effectiveSize] ?? 0;

  const isOutOfStock = effectiveBowls <= 0;

  const isAdded = useMemo(
    () => cart.some((item) => item.id === dish.id && item.size === effectiveSize),
    [cart, dish.id, effectiveSize]
  );

  const handleAdd = () => {
    if (!effectiveSize || effectiveBowls <= 0) return;

    addToCart(
      {
        id: dish.id,
        title: dish.title,
        img: dish.img,
        prices: dish.prices,
        size: effectiveSize,
        bowls: effectiveBowls,
      },
      orderType
    );

    if (!selectedSize && effectiveSize) {
      setSelectedSize(effectiveSize);
    }
  };

  return (
    <article className="relative bg-slate-950 rounded-2xl p-3 sm:p-4 pt-12 sm:pt-14 shadow-lg flex flex-col items-center w-full mt-8">
      {/* IMAGE */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-8 sm:-top-10">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#0c0f13]">
          <img src={dish.img} alt={dish.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* TITLE */}
      <h3 className="mt-3 text-xs sm:text-sm font-semibold text-white truncate text-center w-full px-1 py-1">
        {dish.title}
      </h3>

      {/* PRICE */}
      <div className="mt-2 flex gap-2 items-end flex-wrap justify-center">
        {dish.oldPrice && (
          <span className="text-[10px] sm:text-xs text-red-500 line-through">
            {dish.oldPrice.toFixed(2)}
          </span>
        )}
        <span className="text-xs sm:text-sm font-semibold text-[#9fe79f]">
          {Number(effectivePrice).toFixed(2)} AED
        </span>
      </div>

      {/* BOWLS */}
      <div className="mt-1 sm:mt-2 text-[10px] sm:text-xs text-gray-400">
        {effectiveBowls} Bowls Available
      </div>

      {/* SIZES */}
      <div className="mt-3 flex gap-2 flex-wrap justify-center">
        {dish.sizes?.map((size) => {
          const active = size === selectedSize || (!selectedSize && size === dish.sizes[0]);
          return (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`text-[10px] sm:text-[11px] px-2 py-1 rounded-md border ${
                active
                  ? "bg-[#9fe79f] text-black border-[#9fe79f]"
                  : "bg-[#111827] text-gray-300 border-[#1f2937]"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>

      {/* ADD BUTTON */}
      <div className="mt-3 sm:mt-4 w-full flex justify-center">
        <button
          onClick={handleAdd}
          disabled={isAdded || isOutOfStock}
          className={`px-4 py-1.5 text-xs sm:text-sm rounded-md font-semibold transition w-full sm:w-auto ${
            isAdded
              ? "bg-green-500 text-black cursor-default"
              : isOutOfStock
              ? "bg-[#141823] text-red-600 font-semibold"
              : "bg-[#141823] text-orange-400 hover:bg-[#1a1f2e]"
          }`}
        >
          {isAdded ? "Added" : isOutOfStock ? "Sold Out" : "Add"}
        </button>

        {/* WISHLIST */}
        <button
          onClick={() =>
            toggleWishlist({
              id: dish.id,
              title: dish.title,
              img: dish.img,
              prices: dish.prices,
              sizes: dish.sizes,
            })
          }
          className="absolute right-3 z-10 text-lg sm:text-xl top-20 sm:top-3"
        >
          {fav ? (
            <AiFillHeart className="text-red-600" />
          ) : (
            <AiOutlineHeart className="text-gray-400 hover:text-red-400" />
          )}
        </button>
      </div>
    </article>
  );
};

export default DishCard;

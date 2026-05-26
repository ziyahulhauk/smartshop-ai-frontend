import {
  Link,
} from "react-router-dom";

import {
  useState,
} from "react";

import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaBolt,
  FaEye,
  FaTruck,
  FaShieldAlt,
  FaRobot,
} from "react-icons/fa";

function ProductCard({
  product,
  addToCart,
  addToWishlist,
}) {
  const [
    imageLoading,
    setImageLoading,
  ] = useState(true);

  const [
    liked,
    setLiked,
  ] = useState(false);

  // RANDOM AI RATING
  const rating =
    (
      Math.random() * 1 +
      4
    ).toFixed(1);

  // RANDOM SOLD COUNT
  const sold =
    Math.floor(
      Math.random() * 500
    ) + 50;

  // RANDOM DELIVERY
  const delivery =
    Math.floor(
      Math.random() * 4
    ) + 2;

  // RANDOM DISCOUNT
  const discount =
    Math.floor(
      Math.random() * 40
    ) + 10;

  const originalPrice =
    Math.floor(
      product.price +
        product.price *
          (discount / 100)
    );

  // STOCK STATUS
  const stockStatus =
    product.stock > 0
      ? "In Stock"
      : "Out Of Stock";

  // AI TAG
  const aiTags = [
    "AI Recommended 🤖",
    "Trending 🔥",
    "Best Seller 🏆",
    "Premium Choice 👑",
  ];

  const randomTag =
    aiTags[
      Math.floor(
        Math.random() *
          aiTags.length
      )
    ];

  return (
    <div className="group relative overflow-hidden backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[30px] shadow-2xl hover:shadow-green-500/30 hover:scale-[1.02] transition-all duration-500">

      {/* TOP BADGES */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-3">

        <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-xl">
          {discount}% OFF
        </span>

        <span className="bg-black/50 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-full text-xs font-semibold">
          {randomTag}
        </span>
      </div>

      {/* WISHLIST */}
      <button
        onClick={() => {
          setLiked(!liked);

          if (
            addToWishlist
          ) {
            addToWishlist(
              product._id
            );
          }
        }}
        className={`absolute top-4 right-4 z-20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/20 transition-all duration-300 ${
          liked
            ? "bg-pink-500 text-white"
            : "bg-black/40 text-white hover:bg-pink-500"
        }`}
      >
        <FaHeart />
      </button>

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        {imageLoading && (
          <div className="absolute inset-0 bg-black/30 animate-pulse flex items-center justify-center z-10">
            <h1 className="text-white text-xl font-bold">
              Loading...
            </h1>
          </div>
        )}

        <img
          src={product.image}
          alt={product.name}
          onLoad={() =>
            setImageLoading(
              false
            )
          }
          className="w-full h-72 object-cover group-hover:scale-110 transition-all duration-700"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90"></div>

        {/* QUICK ACTIONS */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 flex gap-3">

          <Link
            to={`/product/${product._id}`}
          >
            <button className="bg-white text-black px-5 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all duration-300">
              <FaEye />
              View
            </button>
          </Link>

          <button
            onClick={() => {
              if (
                addToCart
              ) {
                addToCart(
                  product._id
                );
              }
            }}
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all duration-300"
          >
            <FaShoppingCart />
            Add
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 text-white">

        {/* CATEGORY */}
        <div className="flex items-center justify-between mb-4">

          <span className="bg-blue-500/20 border border-blue-400/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold">
            {
              product.category ||
              "Premium"
            }
          </span>

          <div className="flex items-center gap-2 text-yellow-400">
            <FaStar />
            <span className="font-bold">
              {rating}
            </span>
          </div>
        </div>

        {/* PRODUCT NAME */}
        <h2 className="text-3xl font-extrabold line-clamp-1">
          {product.name}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-300 mt-4 leading-7 line-clamp-3">
          {
            product.description
          }
        </p>

        {/* FEATURES */}
        <div className="flex flex-wrap gap-3 mt-5">

          <span className="bg-green-500/10 border border-green-400/20 text-green-300 px-3 py-2 rounded-xl text-sm">
            ⚡ Fast Delivery
          </span>

          <span className="bg-purple-500/10 border border-purple-400/20 text-purple-300 px-3 py-2 rounded-xl text-sm">
            🔒 Secure
          </span>

          <span className="bg-pink-500/10 border border-pink-400/20 text-pink-300 px-3 py-2 rounded-xl text-sm">
            🤖 AI Choice
          </span>
        </div>

        {/* PRICE SECTION */}
        <div className="mt-6 flex items-end justify-between">

          <div>
            <div className="flex items-center gap-3">

              <h2 className="text-4xl font-extrabold text-green-400">
                ₹ {product.price}
              </h2>

              <span className="text-gray-500 line-through text-lg">
                ₹
                {
                  originalPrice
                }
              </span>
            </div>

            <p className="text-sm text-green-300 mt-2">
              You Save ₹
              {originalPrice -
                product.price}
            </p>
          </div>

          <div className="text-right">
            <p
              className={`font-bold ${
                product.stock > 0
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {stockStatus}
            </p>

            <p className="text-gray-400 text-sm mt-1">
              {sold}+ Sold
            </p>
          </div>
        </div>

        {/* DELIVERY */}
        <div className="mt-6 bg-black/20 border border-white/10 rounded-2xl p-4 space-y-3">

          <div className="flex items-center gap-3 text-gray-300">
            <FaTruck className="text-green-400" />

            <p>
              Delivery In{" "}
              <span className="font-bold text-white">
                {delivery} Days
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <FaShieldAlt className="text-blue-400" />

            <p>
              100% Secure
              Payment
            </p>
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <FaRobot className="text-pink-400" />

            <p>
              AI Smart
              Recommendation
            </p>
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <FaBolt className="text-yellow-400" />

            <p>
              Express Shipping
              Available
            </p>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="grid grid-cols-2 gap-4 mt-8">

          <button
            onClick={() => {
              if (
                addToCart
              ) {
                addToCart(
                  product._id
                );
              }
            }}
            disabled={
              product.stock <= 0
            }
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed transition-all duration-300 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105"
          >
            Add To Cart 🛒
          </button>

          <Link
            to={`/product/${product._id}`}
          >
            <button className="w-full bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105">
              View Details 👀
            </button>
          </Link>
        </div>

        {/* FOOTER */}
        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-sm text-gray-400">

          <p>
            SKU:
            {" "}
            {
              product._id?.slice(
                0,
                8
              )
            }
          </p>

          <p>
            Updated Recently
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
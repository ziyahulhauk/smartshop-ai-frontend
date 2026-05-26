import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  getWishlist,
  removeWishlist,
} from "../api/wishlistApi";

import adminBg from "../assets/admin-bg.png";

function Wishlist() {
  const [wishlist, setWishlist] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("");

  const [sortBy, setSortBy] =
    useState("");

  const [
    estimatedValue,
    setEstimatedValue,
  ] = useState(0);

  const [
    premiumItems,
    setPremiumItems,
  ] = useState(0);

  const [
    recentlyAdded,
    setRecentlyAdded,
  ] = useState([]);

  const [
    aiSuggestions,
    setAiSuggestions,
  ] = useState([]);

  const [
    wishlistInsights,
    setWishlistInsights,
  ] = useState("");

  const userId =
    localStorage.getItem(
      "userId"
    );

  useEffect(() => {
    fetchWishlist();
  }, []);

  useEffect(() => {
    if (
      wishlist?.products
        ?.length
    ) {
      const total =
        wishlist.products.reduce(
          (acc, item) =>
            acc +
            item.productId
              .price,
          0
        );

      setEstimatedValue(
        total
      );

      const premium =
        wishlist.products.filter(
          (item) =>
            item.productId
              .price > 5000
        );

      setPremiumItems(
        premium.length
      );

      setRecentlyAdded(
        wishlist.products.slice(
          0,
          3
        )
      );

      setAiSuggestions(
        wishlist.products.slice(
          0,
          2
        )
      );

      if (total > 20000) {
        setWishlistInsights(
          "Luxury Shopping Pattern Detected 👑"
        );
      } else if (
        total > 10000
      ) {
        setWishlistInsights(
          "Premium Shopping Activity Detected ⚡"
        );
      } else {
        setWishlistInsights(
          "Smart Budget Shopping Active 💡"
        );
      }
    }
  }, [wishlist]);

  const fetchWishlist =
    async () => {
      try {
        setLoading(true);

        const res =
          await getWishlist(
            userId
          );

        setWishlist(
          res.data
        );
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

  const handleRemove =
    async (
      productId
    ) => {
      try {
        await removeWishlist({
          userId,
          productId,
        });

        alert(
          "Removed From Wishlist ❌"
        );

        fetchWishlist();
      } catch (err) {
        console.log(err);
      }
    };

  const filteredProducts =
    useMemo(() => {
      let updated =
        wishlist?.products
          ? [
              ...wishlist.products,
            ]
          : [];

      // SEARCH
      if (search) {
        updated =
          updated.filter(
            (item) =>
              item.productId.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
          );
      }

      // CATEGORY
      if (
        selectedCategory
      ) {
        updated =
          updated.filter(
            (item) =>
              item.productId
                .category ===
              selectedCategory
          );
      }

      // SORT
      if (
        sortBy === "low"
      ) {
        updated.sort(
          (a, b) =>
            a.productId.price -
            b.productId.price
        );
      }

      if (
        sortBy === "high"
      ) {
        updated.sort(
          (a, b) =>
            b.productId.price -
            a.productId.price
        );
      }

      return updated;
    }, [
      wishlist,
      search,
      selectedCategory,
      sortBy,
    ]);

  const totalItems =
    wishlist?.products
      ?.length || 0;

  const totalCategories =
    new Set(
      wishlist?.products?.map(
        (item) =>
          item.productId
            .category
      )
    ).size || 0;

  return (
    <div
      className="min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.88),
          rgba(0,0,0,0.95)
        ), url(${adminBg})`,
      }}
    >
      {/* HERO */}
      <div className="px-10 pt-20 pb-14">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div>
            <p className="uppercase tracking-[8px] text-pink-400 font-bold">
              SmartShop AI
            </p>

            <h1 className="text-7xl font-extrabold tracking-[10px] mt-4">
              WISHLIST ❤️
            </h1>

            <p className="text-gray-300 text-2xl mt-6 leading-10 max-w-4xl">
              Save your
              favorite premium
              products,
              organize smart
              shopping
              collections and
              discover AI
              powered
              recommendations
              with futuristic
              wishlist
              management.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">
                <p className="text-gray-400">
                  Wishlist Items
                </p>

                <h2 className="text-5xl font-extrabold text-pink-400 mt-2">
                  {
                    totalItems
                  }
                </h2>
              </div>

              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">
                <p className="text-gray-400">
                  Categories
                </p>

                <h2 className="text-5xl font-extrabold text-blue-400 mt-2">
                  {
                    totalCategories
                  }
                </h2>
              </div>

              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">
                <p className="text-gray-400">
                  Wishlist Value
                </p>

                <h2 className="text-5xl font-extrabold text-green-400 mt-2">
                  ₹
                  {
                    estimatedValue
                  }
                </h2>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-5">
            <Link to="/home">
              <button className="bg-green-500 hover:bg-green-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105">
                Continue Shopping 🛍️
              </button>
            </Link>

            <Link to="/cart">
              <button className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105">
                Open Cart 🛒
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="px-10">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
          <div className="grid md:grid-cols-4 gap-5">
            <input
              type="text"
              placeholder="Search wishlist..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target
                    .value
                )
              }
              className="bg-black/20 border border-white/20 rounded-2xl p-4 outline-none"
            />

            <select
              value={
                selectedCategory
              }
              onChange={(e) =>
                setSelectedCategory(
                  e.target
                    .value
                )
              }
              className="bg-black/20 border border-white/20 rounded-2xl p-4 outline-none"
            >
              <option value="">
                All Categories
              </option>

              <option value="Electronics">
                Electronics
              </option>

              <option value="Fashion">
                Fashion
              </option>

              <option value="Shoes">
                Shoes
              </option>

              <option value="Mobiles">
                Mobiles
              </option>
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target
                    .value
                )
              }
              className="bg-black/20 border border-white/20 rounded-2xl p-4 outline-none"
            >
              <option value="">
                Sort Products
              </option>

              <option value="low">
                Price Low To High
              </option>

              <option value="high">
                Price High To Low
              </option>
            </select>

            <div className="bg-pink-500/20 border border-pink-500/30 rounded-2xl p-4 flex items-center justify-center">
              <h2 className="text-xl font-bold text-pink-300">
                💖 Favorite
                Collection
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* INSIGHTS */}
      <div className="px-10 mt-10">
        <div className="bg-gradient-to-r from-pink-500/20 to-blue-500/20 border border-white/20 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-4xl font-bold">
            AI Wishlist
            Insights 🤖
          </h2>

          <p className="text-gray-300 mt-5 text-xl leading-9">
            {
              wishlistInsights
            }
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-black/20 rounded-2xl p-5">
              <p className="text-gray-400">
                Premium Products
              </p>

              <h3 className="text-4xl font-bold text-pink-400 mt-2">
                {
                  premiumItems
                }
              </h3>
            </div>

            <div className="bg-black/20 rounded-2xl p-5">
              <p className="text-gray-400">
                Smart Savings
              </p>

              <h3 className="text-4xl font-bold text-green-400 mt-2">
                ₹
                {Math.floor(
                  estimatedValue *
                    0.12
                )}
              </h3>
            </div>

            <div className="bg-black/20 rounded-2xl p-5">
              <p className="text-gray-400">
                Loyalty Points
              </p>

              <h3 className="text-4xl font-bold text-yellow-400 mt-2">
                {Math.floor(
                  estimatedValue /
                    100
                )}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="px-10 py-14">
        {loading ? (
          <div className="text-center py-24">
            <h1 className="text-5xl font-bold text-pink-400 animate-pulse">
              Loading Wishlist...
            </h1>
          </div>
        ) : !filteredProducts
            ?.length ? (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-20 text-center shadow-2xl">
            <h1 className="text-7xl font-extrabold">
              Wishlist Empty 💔
            </h1>

            <p className="text-gray-400 text-2xl mt-6">
              Add premium
              products to your
              wishlist and
              build your dream
              shopping
              collection.
            </p>

            <Link to="/home">
              <button className="mt-10 bg-pink-500 hover:bg-pink-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105">
                Explore Products 🚀
              </button>
            </Link>
          </div>
        ) : (
          <>
            {/* PRODUCTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(
                (item) => (
                  <div
                    key={
                      item
                        .productId
                        ._id
                    }
                    className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500"
                  >
                    {/* IMAGE */}
                    <div className="overflow-hidden relative">
                      <img
                        src={
                          item
                            .productId
                            .image
                        }
                        alt={
                          item
                            .productId
                            .name
                        }
                        className="w-full h-72 object-cover group-hover:scale-110 transition-all duration-700"
                      />

                      <div className="absolute top-5 right-5 bg-pink-500 text-white px-4 py-2 rounded-full font-bold shadow-xl">
                        ❤️ Saved
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-6 text-white">
                      <h2 className="text-3xl font-bold">
                        {
                          item
                            .productId
                            .name
                        }
                      </h2>

                      <p className="text-gray-300 mt-4 leading-8">
                        {
                          item
                            .productId
                            .description
                        }
                      </p>

                      <p className="text-green-400 text-3xl font-bold mt-5">
                        ₹
                        {
                          item
                            .productId
                            .price
                        }
                      </p>

                      {/* FEATURES */}
                      <div className="flex flex-wrap gap-3 mt-6">
                        <span className="bg-pink-500/20 border border-pink-500/30 px-4 py-2 rounded-xl text-pink-300">
                          Trending
                        </span>

                        <span className="bg-blue-500/20 border border-blue-500/30 px-4 py-2 rounded-xl text-blue-300">
                          AI Choice
                        </span>

                        <span className="bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-xl text-green-300">
                          Premium
                        </span>
                      </div>

                      {/* ACTIONS */}
                      <div className="mt-8 flex gap-4">
                        <Link
                          to={`/product/${item.productId._id}`}
                          className="flex-1"
                        >
                          <button className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 text-white py-3 rounded-2xl font-bold shadow-xl">
                            View Product 👀
                          </button>
                        </Link>

                        <button
                          onClick={() =>
                            handleRemove(
                              item
                                .productId
                                ._id
                            )
                          }
                          className="bg-red-500 hover:bg-red-600 transition-all duration-300 text-white px-5 py-3 rounded-2xl font-bold shadow-xl"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* RECENTLY ADDED */}
            <div className="mt-16">
              <h2 className="text-5xl font-extrabold mb-10">
                Recently Added ⚡
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                {recentlyAdded.map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={index}
                      className="bg-white/10 border border-white/20 rounded-3xl p-5 shadow-2xl"
                    >
                      <img
                        src={
                          item
                            .productId
                            .image
                        }
                        alt={
                          item
                            .productId
                            .name
                        }
                        className="w-full h-52 object-cover rounded-2xl"
                      />

                      <h2 className="text-2xl font-bold mt-5">
                        {
                          item
                            .productId
                            .name
                        }
                      </h2>

                      <p className="text-green-400 text-2xl font-bold mt-3">
                        ₹
                        {
                          item
                            .productId
                            .price
                        }
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* AI RECOMMENDATIONS */}
            <div className="mt-16">
              <h2 className="text-5xl font-extrabold mb-10">
                AI Suggestions 🤖
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {aiSuggestions.map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-pink-500/20 to-blue-500/20 border border-white/20 rounded-3xl p-6 shadow-2xl flex items-center gap-6"
                    >
                      <img
                        src={
                          item
                            .productId
                            .image
                        }
                        alt={
                          item
                            .productId
                            .name
                        }
                        className="w-36 h-36 rounded-3xl object-cover"
                      />

                      <div>
                        <h2 className="text-3xl font-bold">
                          {
                            item
                              .productId
                              .name
                          }
                        </h2>

                        <p className="text-gray-300 mt-4">
                          AI detected
                          this as your
                          favorite
                          shopping
                          pattern.
                        </p>

                        <button className="mt-5 bg-white text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-all duration-300">
                          Buy Now ⚡
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
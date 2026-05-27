import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getProducts,
} from "../api/productApi";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../api/cartApi";
import adminBg from "../assets/admin-bg.png";

function Home() {
  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [sortBy, setSortBy] =
    useState("");

  const [priceRange,
    setPriceRange] =
    useState(100000);

  const [featuredProducts,
    setFeaturedProducts] =
    useState([]);

  const [currentBanner,
    setCurrentBanner] =
    useState(0);

  // AUTO BANNER SLIDER
  const banners = [
    "AI Powered Shopping Experience",
    "Smart Recommendations For You",
    "Future Of Online Shopping",
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const interval =
      setInterval(() => {
        setCurrentBanner(
          (prev) =>
            (prev + 1) %
            banners.length
        );
      }, 3000);

    return () =>
      clearInterval(interval);
  }, []);

  const handleAddToCart = async (
  productId
) => {
  try {
    const userId =
      localStorage.getItem(
        "userId"
      );

    if (!userId) {
      alert("Please Login First");
      return;
    }

    await addToCart({
      userId,
      productId,
      quantity: 1,
    });

    alert(
      "Added To Cart 🛒"
    );
  } catch (err) {
    console.log(err);

    alert(
      "Failed To Add Cart ❌"
    );
  }
};

  // FETCH PRODUCTS
  const fetchProducts =
    async () => {
      try {
        setLoading(true);

        const res =
          await getProducts();

        setProducts(
          res.data
        );

        setFeaturedProducts(
          res.data.slice(0, 3)
        );
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    const navigate =
  useNavigate();

const handleExplore =
  () => {
    const productsSection =
      document.getElementById(
        "products-section"
      );

    productsSection?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );
  };

const handleAI =
  () => {
    navigate("/ai");
  };

  // FILTER + SORT LOGIC
  const filteredProducts =
    useMemo(() => {
      let updated =
        [...products];

      // SEARCH
      if (search) {
        updated =
          updated.filter(
            (item) =>
              item.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
          );
      }

      // CATEGORY
      if (category) {
        updated =
          updated.filter(
            (item) =>
              item.category ===
              category
          );
      }

      // PRICE RANGE
      updated =
        updated.filter(
          (item) =>
            item.price <=
            priceRange
        );

      // SORTING
      if (
        sortBy ===
        "low-high"
      ) {
        updated.sort(
          (a, b) =>
            a.price -
            b.price
        );
      }

      if (
        sortBy ===
        "high-low"
      ) {
        updated.sort(
          (a, b) =>
            b.price -
            a.price
        );
      }

      if (
        sortBy ===
        "a-z"
      ) {
        updated.sort((a, b) =>
          a.name.localeCompare(
            b.name
          )
        );
      }

      return updated;
    }, [
      products,
      search,
      category,
      sortBy,
      priceRange,
    ]);

  // STATS
  const totalProducts =
    products.length;

  const totalCategories =
    new Set(
      products.map(
        (item) =>
          item.category
      )
    ).size;

  const totalStoreValue =
    products.reduce(
      (acc, item) =>
        acc + item.price,
      0
    );

  const averagePrice =
    totalProducts > 0
      ? Math.floor(
          totalStoreValue /
            totalProducts
        )
      : 0;


  return (
    <div
      className="min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.90),
          rgba(0,0,0,0.94)
        ), url(${adminBg})`,
      }}
    >
      {/* HERO */}
      <div className="px-10 pt-20 pb-24">
        <div className="max-w-7xl">
          <h1 className="text-7xl font-extrabold tracking-[10px] leading-tight">
            SMARTSHOP AI
          </h1>

          <div className="mt-8 h-[60px] overflow-hidden">
            <h2 className="text-3xl text-green-400 font-bold animate-pulse">
              {
                banners[
                  currentBanner
                ]
              }
            </h2>
          </div>

          <p className="mt-8 text-xl text-gray-300 leading-10 max-w-5xl">
            SmartShop AI is
            a futuristic AI
            powered e-commerce
            platform featuring
            intelligent
            recommendations,
            wishlist system,
            analytics,
            reviews,
            Razorpay payments,
            admin dashboard,
            secure
            authentication
            and modern UI.
          </p>

          {/* HERO BUTTONS */}
          <div className="flex flex-wrap gap-6 mt-12">
          <button
  onClick={handleExplore}
  className="bg-green-500 hover:bg-green-600 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl hover:scale-105"
>
  Explore Store 🚀
</button>

<button
  onClick={handleAI}
  className="bg-white/10 border border-white/20 backdrop-blur-xl hover:bg-white/20 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl hover:scale-105"
>
  AI Recommendations 🤖
</button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-10">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300">
          <h2 className="text-xl text-gray-300">
            Total Products
          </h2>

          <p className="text-6xl font-extrabold mt-5 text-green-400">
            {
              totalProducts
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300">
          <h2 className="text-xl text-gray-300">
            Categories
          </h2>

          <p className="text-6xl font-extrabold mt-5 text-blue-400">
            {
              totalCategories
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300">
          <h2 className="text-xl text-gray-300">
            Store Value
          </h2>

          <p className="text-5xl font-extrabold mt-5 text-pink-400">
            ₹
            {
              totalStoreValue
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300">
          <h2 className="text-xl text-gray-300">
            Avg Price
          </h2>

          <p className="text-5xl font-extrabold mt-5 text-yellow-400">
            ₹
            {
              averagePrice
            }
          </p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="px-10 mt-20">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-4xl font-bold mb-8">
            Smart Filters 🔍
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="bg-white/10 border border-white/20 text-white placeholder-gray-400 p-5 rounded-2xl outline-none"
            />

            {/* CATEGORY */}
            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
              className="bg-white/10 border border-white/20 text-white p-5 rounded-2xl outline-none"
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

            {/* SORT */}
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value
                )
              }
              className="bg-white/10 border border-white/20 text-white p-5 rounded-2xl outline-none"
            >
              <option value="">
                Sort By
              </option>

              <option value="low-high">
                Price Low-High
              </option>

              <option value="high-low">
                Price High-Low
              </option>

              <option value="a-z">
                A-Z
              </option>
            </select>

            {/* PRICE */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4">
              <p className="mb-2 text-gray-300">
                Max Price ₹
                {priceRange}
              </p>

              <input
                type="range"
                min="100"
                max="100000"
                value={
                  priceRange
                }
                onChange={(e) =>
                  setPriceRange(
                    e.target.value
                  )
                }
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED */}
      <div className="px-10 mt-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-5xl font-extrabold tracking-[6px]">
              FEATURED
            </h2>

            <p className="text-gray-400 mt-3">
              AI Selected
              Trending Products
            </p>
          </div>

          <button className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl backdrop-blur-xl hover:bg-white/20 transition-all duration-300">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProducts.map(
            (product) => (
             <ProductCard
  key={product._id}
  product={product}
  addToCart={
    handleAddToCart
  }
/>
            )
          )}
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="px-10 mt-28 pb-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-5xl font-extrabold tracking-[6px]">
              ALL PRODUCTS
            </h2>

            <p className="text-gray-400 mt-3">
              {
                filteredProducts.length
              }{" "}
              Products Available
            </p>
          </div>

          <div className="bg-green-500/20 border border-green-400/20 px-6 py-3 rounded-2xl">
            Live Inventory 🟢
          </div>
        </div>

        {loading ? (
          <div className="text-center py-32">
            <h1 className="text-6xl font-bold text-green-400 animate-pulse">
              Loading Products...
            </h1>
          </div>
        ) : filteredProducts.length ===
          0 ? (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-20 text-center shadow-2xl">
            <h1 className="text-6xl font-bold">
              No Products Found 😢
            </h1>

            <p className="text-gray-400 mt-6 text-2xl">
              Try different
              filters or
              keywords
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map(
              (product) => (
                <ProductCard
                  key={
                    product._id
                  }
                  product={
                    product
                  }
                />
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
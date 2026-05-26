import DashboardCharts from "../components/DashboardCharts";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  addProduct,
  deleteProduct,
} from "../api/adminApi";

import {
  getProducts,
} from "../api/productApi";

import adminBg from "../assets/admin-bg.png";

import {
  FaBoxOpen,
  FaRupeeSign,
  FaLayerGroup,
  FaTrash,
  FaSearch,
  FaChartLine,
  FaShoppingCart,
  FaStar,
  FaBolt,
  FaCrown,
  FaBoxes,
  FaSync,
} from "react-icons/fa";

function AdminDashboard() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [
    productLoading,
    setProductLoading,
  ] = useState(false);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [sortBy, setSortBy] =
    useState("");

  const [
    featuredOnly,
    setFeaturedOnly,
  ] = useState(false);

  const [stats, setStats] =
    useState({
      totalRevenue: 0,
      totalStock: 0,
      lowStock: 0,
      premiumProducts: 0,
    });

  const [formData, setFormData] =
    useState({
      name: "",
      description: "",
      price: "",
      category: "",
      stock: "",
      image: null,
      featured: false,
      brand: "",
      discount: "",
      rating: "",
    });

  useEffect(() => {
    fetchProducts();
  }, []);

  // FETCH PRODUCTS
  const fetchProducts =
    async () => {
      try {
        setLoading(true);

        const res =
          await getProducts();

        setProducts(
          res.data || []
        );

        calculateStats(
          res.data || []
        );
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

  // STATS
  const calculateStats = (
    data
  ) => {
    const totalRevenue =
      data.reduce(
        (acc, item) =>
          acc +
          item.price *
            item.stock,
        0
      );

    const totalStock =
      data.reduce(
        (acc, item) =>
          acc + item.stock,
        0
      );

    const lowStock =
      data.filter(
        (item) =>
          item.stock < 5
      ).length;

    const premiumProducts =
      data.filter(
        (item) =>
          item.price > 5000
      ).length;

    setStats({
      totalRevenue,
      totalStock,
      lowStock,
      premiumProducts,
    });
  };

  // HANDLE CHANGE
  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
      type,
      checked,
      files,
    } = e.target;

    if (type === "file") {
      setFormData({
        ...formData,
        image:
          files[0],
      });
    } else if (
      type === "checkbox"
    ) {
      setFormData({
        ...formData,
        [name]:
          checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]:
          value,
      });
    }
  };

  // ADD PRODUCT
  const handleAddProduct =
    async (e) => {
      e.preventDefault();

      if (
        !formData.name ||
        !formData.price ||
        !formData.category
      ) {
        alert(
          "Fill Required Fields ❌"
        );

        return;
      }

      try {
        setProductLoading(
          true
        );

        const data =
          new FormData();

        Object.keys(
          formData
        ).forEach((key) => {
          data.append(
            key,
            formData[key]
          );
        });

        await addProduct(
          data
        );

        alert(
          "Product Added Successfully ✅"
        );

        setFormData({
          name: "",
          description:
            "",
          price: "",
          category:
            "",
          stock: "",
          image: null,
          featured:
            false,
          brand: "",
          discount:
            "",
          rating: "",
        });

        fetchProducts();
      } catch (err) {
        console.log(err);
      } finally {
        setProductLoading(
          false
        );
      }
    };

  // DELETE PRODUCT
  const handleDelete =
    async (id) => {
      const confirmDelete =
        window.confirm(
          "Delete Product?"
        );

      if (
        !confirmDelete
      )
        return;

      try {
        await deleteProduct(
          id
        );

        alert(
          "Deleted Successfully ❌"
        );

        fetchProducts();
      } catch (err) {
        console.log(err);
      }
    };

  // FILTER PRODUCTS
  const filteredProducts =
    useMemo(() => {
      let updated = [
        ...products,
      ];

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

      // FEATURED
      if (
        featuredOnly
      ) {
        updated =
          updated.filter(
            (item) =>
              item.featured
          );
      }

      // SORT
      if (
        sortBy === "low"
      ) {
        updated.sort(
          (a, b) =>
            a.price -
            b.price
        );
      }

      if (
        sortBy ===
        "high"
      ) {
        updated.sort(
          (a, b) =>
            b.price -
            a.price
        );
      }

      if (
        sortBy ===
        "stock"
      ) {
        updated.sort(
          (a, b) =>
            b.stock -
            a.stock
        );
      }

      return updated;
    }, [
      products,
      search,
      category,
      sortBy,
      featuredOnly,
    ]);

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
      <div className="px-10 pt-20 pb-10">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

          <div>
            <p className="uppercase tracking-[8px] text-green-400 font-bold">
              SmartShop AI
            </p>

            <h1 className="text-7xl font-extrabold tracking-[10px] mt-4">
              ADMIN PANEL
            </h1>

            <p className="text-gray-300 text-2xl mt-6 leading-10 max-w-4xl">
              Manage products,
              analytics,
              inventory,
              premium product
              collections and
              futuristic shopping
              operations with
              powerful AI admin
              controls.
            </p>
          </div>

          <button
            onClick={
              fetchProducts
            }
            className="bg-green-500 hover:bg-green-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105 flex items-center gap-4"
          >
            <FaSync />
            Refresh Dashboard
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-10">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
          <FaBoxOpen className="text-5xl text-green-400" />

          <h2 className="text-2xl mt-5 text-gray-300">
            Total Products
          </h2>

          <p className="text-5xl font-extrabold mt-3">
            {
              products.length
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-green-500/20 border border-green-300/20 rounded-3xl p-6 shadow-2xl">
          <FaRupeeSign className="text-5xl text-green-300" />

          <h2 className="text-2xl mt-5 text-gray-300">
            Revenue
          </h2>

          <p className="text-4xl font-extrabold mt-3">
            ₹
            {
              stats.totalRevenue
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-blue-500/20 border border-blue-300/20 rounded-3xl p-6 shadow-2xl">
          <FaBoxes className="text-5xl text-blue-300" />

          <h2 className="text-2xl mt-5 text-gray-300">
            Total Stock
          </h2>

          <p className="text-4xl font-extrabold mt-3">
            {
              stats.totalStock
            }
          </p>
        </div>

        <div className="backdrop-blur-xl bg-pink-500/20 border border-pink-300/20 rounded-3xl p-6 shadow-2xl">
          <FaLayerGroup className="text-5xl text-pink-300" />

          <h2 className="text-2xl mt-5 text-gray-300">
            Categories
          </h2>

          <p className="text-4xl font-extrabold mt-3">
            {
              new Set(
                products.map(
                  (p) =>
                    p.category
                )
              ).size
            }
          </p>
        </div>
      </div>

      {/* EXTRA STATS */}
      <div className="grid md:grid-cols-3 gap-6 px-10 mt-8">

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <FaBolt className="text-4xl text-yellow-400" />

          <h2 className="text-2xl font-bold mt-4">
            Low Stock
          </h2>

          <p className="text-5xl font-extrabold mt-4 text-red-400">
            {
              stats.lowStock
            }
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <FaCrown className="text-4xl text-pink-400" />

          <h2 className="text-2xl font-bold mt-4">
            Premium Products
          </h2>

          <p className="text-5xl font-extrabold mt-4 text-pink-400">
            {
              stats.premiumProducts
            }
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <FaShoppingCart className="text-4xl text-green-400" />

          <h2 className="text-2xl font-bold mt-4">
            Active Products
          </h2>

          <p className="text-5xl font-extrabold mt-4 text-green-400">
            {
              filteredProducts.length
            }
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="px-10 mt-16">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-5xl font-extrabold mb-10">
            Add New Product
          </h2>

          <form
            onSubmit={
              handleAddProduct
            }
            className="grid md:grid-cols-2 gap-5"
          >
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="text"
              name="brand"
              placeholder="Brand Name"
              value={
                formData.brand
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={
                formData.price
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="number"
              name="discount"
              placeholder="Discount %"
              value={
                formData.discount
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={
                formData.category
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={
                formData.stock
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="number"
              name="rating"
              placeholder="Rating"
              value={
                formData.rating
              }
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <input
              type="file"
              name="image"
              onChange={
                handleChange
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-5 outline-none"
            />

            <textarea
              name="description"
              placeholder="Description"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
              className="md:col-span-2 bg-black/30 border border-white/20 rounded-2xl p-5 outline-none h-40 resize-none"
            />

            <div className="md:col-span-2 flex items-center gap-4">
              <input
                type="checkbox"
                name="featured"
                checked={
                  formData.featured
                }
                onChange={
                  handleChange
                }
                className="w-5 h-5"
              />

              <label className="text-lg">
                Featured Product
              </label>
            </div>

            <button
              disabled={
                productLoading
              }
              className="md:col-span-2 bg-green-500 hover:bg-green-600 transition-all duration-300 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-105 disabled:opacity-50"
            >
              {productLoading
                ? "Adding Product..."
                : "Add Product 🚀"}
            </button>
          </form>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="px-10 mt-16">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">

          <div className="grid md:grid-cols-4 gap-5">

            <div className="relative">
              <FaSearch className="absolute top-5 left-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search Product..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target
                      .value
                  )
                }
                className="w-full bg-black/30 border border-white/20 rounded-2xl py-4 pl-12 pr-4 outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target
                    .value
                )
              }
              className="bg-black/30 border border-white/20 rounded-2xl p-4 outline-none"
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
              className="bg-black/30 border border-white/20 rounded-2xl p-4 outline-none"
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

              <option value="stock">
                Stock High To Low
              </option>
            </select>

            <button
              onClick={() =>
                setFeaturedOnly(
                  !featuredOnly
                )
              }
              className={`rounded-2xl font-bold transition-all duration-300 ${
                featuredOnly
                  ? "bg-pink-500"
                  : "bg-blue-500"
              }`}
            >
              {featuredOnly
                ? "Showing Featured"
                : "Featured Filter"}
            </button>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="px-10 mt-16">
        <DashboardCharts
          products={
            products
          }
        />
      </div>

      {/* PRODUCTS */}
      <div className="px-10 mt-16 pb-20">

        <div className="flex items-center justify-between mb-10">

          <h2 className="text-5xl font-extrabold tracking-[5px]">
            PRODUCT INVENTORY
          </h2>

          <p className="text-gray-400 text-xl">
            {
              filteredProducts.length
            }{" "}
            Products Found
          </p>
        </div>

        {loading ? (
          <div className="text-center py-24">
            <h1 className="text-5xl font-bold text-green-400 animate-pulse">
              Loading Products...
            </h1>
          </div>
        ) : filteredProducts.length ===
          0 ? (
          <div className="bg-white/10 border border-white/20 rounded-3xl p-20 text-center">
            <h1 className="text-6xl font-extrabold">
              No Products Found 😢
            </h1>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProducts.map(
              (product) => (
                <div
                  key={
                    product._id
                  }
                  className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500"
                >
                  {/* IMAGE */}
                  <div className="overflow-hidden relative">

                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.name
                      }
                      className="h-72 w-full object-cover group-hover:scale-110 transition-all duration-700"
                    />

                    {product.featured && (
                      <div className="absolute top-5 left-5 bg-pink-500 px-4 py-2 rounded-full text-sm font-bold">
                        Featured
                      </div>
                    )}

                    {product.discount >
                      0 && (
                      <div className="absolute top-5 right-5 bg-green-500 px-4 py-2 rounded-full text-sm font-bold">
                        {
                          product.discount
                        }
                        % OFF
                      </div>
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h2 className="text-3xl font-bold">
                          {
                            product.name
                          }
                        </h2>

                        <p className="text-gray-400 mt-2">
                          {
                            product.brand
                          }
                        </p>
                      </div>

                      <div className="bg-yellow-500/20 border border-yellow-500/30 px-3 py-2 rounded-xl text-yellow-300 flex items-center gap-2">
                        <FaStar />
                        {product.rating ||
                          4.5}
                      </div>
                    </div>

                    <p className="text-gray-300 mt-5 leading-8">
                      {
                        product.description
                      }
                    </p>

                    {/* DETAILS */}
                    <div className="grid grid-cols-2 gap-4 mt-8">

                      <div className="bg-black/30 rounded-2xl p-4">
                        <p className="text-gray-400 text-sm">
                          Price
                        </p>

                        <h3 className="text-3xl font-bold text-green-400 mt-2">
                          ₹
                          {
                            product.price
                          }
                        </h3>
                      </div>

                      <div className="bg-black/30 rounded-2xl p-4">
                        <p className="text-gray-400 text-sm">
                          Stock
                        </p>

                        <h3
                          className={`text-3xl font-bold mt-2 ${
                            product.stock <
                            5
                              ? "text-red-400"
                              : "text-blue-400"
                          }`}
                        >
                          {
                            product.stock
                          }
                        </h3>
                      </div>
                    </div>

                    {/* CATEGORY */}
                    <div className="flex flex-wrap gap-3 mt-6">

                      <span className="bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-xl text-green-300">
                        {
                          product.category
                        }
                      </span>

                      <span className="bg-blue-500/20 border border-blue-500/30 px-4 py-2 rounded-xl text-blue-300">
                        Premium Quality
                      </span>

                      <span className="bg-pink-500/20 border border-pink-500/30 px-4 py-2 rounded-xl text-pink-300">
                        AI Recommended
                      </span>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-4 mt-8">

                      <button className="flex-1 bg-green-500 hover:bg-green-600 transition-all duration-300 py-4 rounded-2xl font-bold shadow-xl">
                        Edit Product
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            product._id
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 transition-all duration-300 px-6 rounded-2xl font-bold shadow-xl"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
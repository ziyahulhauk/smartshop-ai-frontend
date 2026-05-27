import {
  createOrder,
} from "../api/paymentApi";

import axios from "axios";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  getCart,
  removeFromCart,
} from "../api/cartApi";

import adminBg from "../assets/admin-bg.png";

function Cart() {
  const [cart, setCart] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [
    paymentLoading,
    setPaymentLoading,
  ] = useState(false);

  const [
    couponCode,
    setCouponCode,
  ] = useState("");

  const [
    discount,
    setDiscount,
  ] = useState(0);

  const [
    estimatedDays,
    setEstimatedDays,
  ] = useState(3);

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("");

  const [
    sortBy,
    setSortBy,
  ] = useState("");

  const [
    saveAmount,
    setSaveAmount,
  ] = useState(0);

  const [
    loyaltyPoints,
    setLoyaltyPoints,
  ] = useState(0);

  const [
    recommendedProducts,
    setRecommendedProducts,
  ] = useState([]);

  const [
    recentlyViewed,
    setRecentlyViewed,
  ] = useState([]);

  const [
    freeGift,
    setFreeGift,
  ] = useState(false);

  const [
    orderNote,
    setOrderNote,
  ] = useState("");

  const [
    deliveryType,
    setDeliveryType,
  ] = useState("standard");

  const [
    cashback,
    setCashback,
  ] = useState(0);

  const userId =
    localStorage.getItem(
      "userId"
    );

  useEffect(() => {
    fetchCart();

    const randomDays =
      Math.floor(
        Math.random() * 4
      ) + 2;

    setEstimatedDays(
      randomDays
    );
  }, []);

  const fetchCart =
    async () => {
      try {
        setLoading(true);

        const res =
          await getCart(
            userId
          );

        setCart(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

  // FILTER + SORT PRODUCTS
  const filteredProducts =
    useMemo(() => {
      let updated =
        cart?.products
          ? [...cart.products]
          : [];

      // CATEGORY FILTER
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
            a.productId
              .price -
            b.productId.price
        );
      }

      if (
        sortBy === "high"
      ) {
        updated.sort(
          (a, b) =>
            b.productId
              .price -
            a.productId.price
        );
      }

      return updated;
    }, [
      cart,
      selectedCategory,
      sortBy,
    ]);

  // SUBTOTAL
  const subtotal =
    filteredProducts.reduce(
      (acc, item) =>
        acc +
        item.productId
          .price *
          item.quantity,
      0
    );

  // GST
  const gst =
    Math.floor(
      subtotal * 0.18
    );

  // DELIVERY CHARGE
  const deliveryCharge =
    deliveryType ===
    "express"
      ? 199
      : subtotal > 5000
      ? 0
      : 99;

  // FINAL AMOUNT
  const finalAmount =
    subtotal +
    gst +
    deliveryCharge -
    discount;

  // TOTAL ITEMS
  const totalItems =
    filteredProducts.reduce(
      (acc, item) =>
        acc + item.quantity,
      0
    );

  // EFFECTS
  useEffect(() => {
    if (subtotal > 10000) {
      setFreeGift(true);
    } else {
      setFreeGift(false);
    }

    const saved =
      subtotal > 5000
        ? 1200
        : 300;

    setSaveAmount(saved);

    const points =
      Math.floor(
        finalAmount / 100
      );

    setLoyaltyPoints(
      points
    );

    const cb =
      Math.floor(
        finalAmount * 0.05
      );

    setCashback(cb);

    if (
      cart?.products?.length
    ) {
      const random =
        cart.products.slice(
          0,
          3
        );

      setRecommendedProducts(
        random
      );

      setRecentlyViewed(
        random
      );
    }
  }, [
    subtotal,
    finalAmount,
    cart,
  ]);

  // REMOVE PRODUCT
  const handleRemove =
    async (
      productId
    ) => {
      try {
        await removeFromCart({
          userId,
          productId,
        });

        alert(
          "Product Removed ❌"
        );

        fetchCart();
      } catch (err) {
        console.log(err);
      }
    };

  // APPLY COUPON
  const applyCoupon =
    () => {
      if (
        couponCode ===
        "SMART10"
      ) {
        setDiscount(500);

        alert(
          "SMART10 Applied ✅"
        );
      } else if (
        couponCode ===
        "AI20"
      ) {
        setDiscount(1000);

        alert(
          "AI20 Applied ✅"
        );
      } else if (
        couponCode ===
        "PREMIUM50"
      ) {
        setDiscount(2000);

        alert(
          "PREMIUM50 Applied ✅"
        );
      } else {
        setDiscount(0);

        alert(
          "Invalid Coupon ❌"
        );
      }
    };

  // PAYMENT
  const handlePayment =
    async () => {
      try {
        setPaymentLoading(
          true
        );

        const res =
          await createOrder(
            finalAmount
          );

        const options = {
          key:
            "YOUR_RAZORPAY_KEY",

          amount:
            res.data.amount,

          currency:
            res.data.currency,

          name:
            "SmartShop AI",

          description:
            "Premium Shopping Payment",

          order_id:
            res.data.id,

          image:
            "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",

          handler:
            async function (
              response
            ) {
              try {
                alert(
                  "Payment Successful 🎉"
                );

                await axios.post(
                  "https://smartshop-ai-backend-8iff.onrender.com/api/orders/create",
                  {
                    userId,

                    products:
                      filteredProducts,

                    totalAmount:
                      finalAmount,

                    paymentId:
                      response.razorpay_payment_id,

                    orderNote,

                    deliveryType,
                  }
                );

                alert(
                  "Order Placed Successfully ✅"
                );

                fetchCart();
              } catch (err) {
                console.log(
                  err
                );
              }
            },

          prefill: {
            name:
              "SmartShop User",

            email:
              "customer@gmail.com",

            contact:
              "9999999999",
          },

          notes: {
            address:
              "SmartShop AI HQ",
          },

          theme: {
            color:
              "#22c55e",
          },
        };

        const razorpay =
          new window.Razorpay(
            options
          );

        razorpay.open();
      } catch (err) {
        console.log(err);
      } finally {
        setPaymentLoading(
          false
        );
      }
    };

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
            <p className="uppercase tracking-[8px] text-green-400 font-bold">
              SmartShop AI
            </p>

            <h1 className="text-7xl font-extrabold tracking-[10px] mt-4">
              MY CART
            </h1>

            <p className="text-gray-300 text-2xl mt-6 leading-10 max-w-4xl">
              Premium futuristic
              shopping cart with
              intelligent checkout,
              AI powered
              recommendations,
              fast delivery and
              secure Razorpay
              payments.
            </p>

            {/* STATS */}
            <div className="grid md:grid-cols-4 gap-5 mt-10">
              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">
                <p className="text-gray-400">
                  Cart Items
                </p>

                <h2 className="text-5xl font-extrabold text-green-400 mt-2">
                  {
                    totalItems
                  }
                </h2>
              </div>

              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">
                <p className="text-gray-400">
                  Delivery
                </p>

                <h2 className="text-5xl font-extrabold text-blue-400 mt-2">
                  {
                    estimatedDays
                  }{" "}
                  Days
                </h2>
              </div>

              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">
                <p className="text-gray-400">
                  Cashback
                </p>

                <h2 className="text-5xl font-extrabold text-pink-400 mt-2">
                  ₹
                  {
                    cashback
                  }
                </h2>
              </div>

              <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">
                <p className="text-gray-400">
                  Loyalty Points
                </p>

                <h2 className="text-5xl font-extrabold text-yellow-400 mt-2">
                  {
                    loyaltyPoints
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

            <Link to="/wishlist">
              <button className="bg-pink-500 hover:bg-pink-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105">
                Open Wishlist ❤️
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="px-10">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-5">
            <select
              value={
                selectedCategory
              }
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value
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
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value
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

            <div className="bg-green-500/20 border border-green-500/30 rounded-2xl p-4 flex items-center justify-center">
              <h2 className="text-xl font-bold text-green-300">
                🎁 Cashback
                Available
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="px-10 py-14">
        {loading ? (
          <div className="text-center py-24">
            <h1 className="text-5xl font-bold text-green-400 animate-pulse">
              Loading Cart...
            </h1>
          </div>
        ) : !filteredProducts
            ?.length ? (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-20 text-center shadow-2xl">
            <h1 className="text-7xl font-extrabold">
              Cart Is Empty 🛒
            </h1>

            <p className="text-gray-400 text-2xl mt-6">
              Add futuristic
              products and start
              your premium
              shopping journey.
            </p>

            <Link to="/home">
              <button className="mt-10 bg-green-500 hover:bg-green-600 transition-all duration-300 px-10 py-5 rounded-3xl text-xl font-bold shadow-2xl hover:scale-105">
                Explore Products 🚀
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            {/* LEFT */}
            <div className="lg:col-span-2 space-y-8">
              {filteredProducts.map(
                (item) => (
                  <div
                    key={
                      item
                        .productId
                        ._id
                    }
                    className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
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
                        className="w-full md:w-56 h-56 object-cover rounded-3xl"
                      />

                      <div className="flex-1">
                        <h2 className="text-4xl font-bold">
                          {
                            item
                              .productId
                              .name
                          }
                        </h2>

                        <p className="text-gray-300 mt-5 leading-8">
                          {
                            item
                              .productId
                              .description
                          }
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                          <div className="bg-black/30 rounded-2xl p-5">
                            <p className="text-gray-400">
                              Price
                            </p>

                            <h3 className="text-3xl font-bold text-green-400 mt-2">
                              ₹
                              {
                                item
                                  .productId
                                  .price
                              }
                            </h3>
                          </div>

                          <div className="bg-black/30 rounded-2xl p-5">
                            <p className="text-gray-400">
                              Quantity
                            </p>

                            <h3 className="text-3xl font-bold text-blue-400 mt-2">
                              {
                                item.quantity
                              }
                            </h3>
                          </div>

                          <div className="bg-black/30 rounded-2xl p-5">
                            <p className="text-gray-400">
                              Total
                            </p>

                            <h3 className="text-3xl font-bold text-pink-400 mt-2">
                              ₹
                              {item
                                .productId
                                .price *
                                item.quantity}
                            </h3>
                          </div>
                        </div>

                        {/* BADGES */}
                        <div className="flex flex-wrap gap-3 mt-6">
                          <span className="bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-xl text-green-300">
                            Premium Quality
                          </span>

                          <span className="bg-blue-500/20 border border-blue-500/30 px-4 py-2 rounded-xl text-blue-300">
                            Fast Delivery
                          </span>

                          <span className="bg-pink-500/20 border border-pink-500/30 px-4 py-2 rounded-xl text-pink-300">
                            AI Recommended
                          </span>
                        </div>

                        <button
                          onClick={() =>
                            handleRemove(
                              item
                                .productId
                                ._id
                            )
                          }
                          className="mt-8 bg-red-500 hover:bg-red-600 transition-all duration-300 text-white px-7 py-4 rounded-2xl font-bold shadow-xl hover:scale-105"
                        >
                          Remove Product ❌
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* PREMIUM */}
              <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-white/20 rounded-3xl p-8 shadow-2xl">
                <h2 className="text-4xl font-bold">
                  SmartShop Premium 👑
                </h2>

                <p className="text-gray-300 mt-5 leading-9 text-lg">
                  Unlock premium AI
                  recommendations,
                  exclusive cashback,
                  express delivery,
                  VIP support and
                  early product
                  access.
                </p>

                <button className="mt-8 bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300">
                  Upgrade Premium
                </button>
              </div>

              {/* FREE GIFT */}
              {freeGift && (
                <div className="bg-pink-500/20 border border-pink-500/30 rounded-3xl p-8 shadow-2xl">
                  <h2 className="text-4xl font-bold">
                    🎁 Free Gift
                    Unlocked
                  </h2>

                  <p className="text-gray-300 mt-5 text-lg leading-8">
                    Your cart crossed
                    ₹10000. You
                    unlocked a premium
                    SmartShop AI gift.
                  </p>
                </div>
              )}

              {/* RECOMMENDED */}
              <div>
                <h2 className="text-5xl font-extrabold mb-10">
                  Recommended For You
                  🤖
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  {recommendedProducts.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={
                          index
                        }
                        className="bg-white/10 border border-white/20 rounded-3xl p-5 flex items-center gap-5"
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
                          className="w-32 h-32 rounded-2xl object-cover"
                        />

                        <div>
                          <h2 className="text-2xl font-bold">
                            {
                              item
                                .productId
                                .name
                            }
                          </h2>

                          <p className="text-green-400 text-xl mt-2">
                            ₹
                            {
                              item
                                .productId
                                .price
                            }
                          </p>

                          <button className="mt-4 bg-green-500 hover:bg-green-600 transition-all duration-300 px-5 py-2 rounded-xl font-bold">
                            Add Again
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl h-fit sticky top-10">
              <h2 className="text-5xl font-extrabold">
                Order Summary
              </h2>

              {/* COUPON */}
              <div className="mt-10">
                <p className="text-gray-300 mb-4">
                  Apply Coupon
                </p>

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter Coupon"
                    value={
                      couponCode
                    }
                    onChange={(e) =>
                      setCouponCode(
                        e.target
                          .value
                      )
                    }
                    className="flex-1 bg-black/30 border border-white/20 rounded-2xl px-5 py-4 outline-none"
                  />

                  <button
                    onClick={
                      applyCoupon
                    }
                    className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 px-6 rounded-2xl font-bold"
                  >
                    Apply
                  </button>
                </div>

                <p className="text-sm text-gray-400 mt-3">
                  SMART10 • AI20 •
                  PREMIUM50
                </p>
              </div>

              {/* DELIVERY */}
              <div className="mt-8">
                <p className="text-gray-300 mb-4">
                  Delivery Type
                </p>

                <select
                  value={
                    deliveryType
                  }
                  onChange={(e) =>
                    setDeliveryType(
                      e.target
                        .value
                    )
                  }
                  className="w-full bg-black/30 border border-white/20 rounded-2xl px-5 py-4 outline-none"
                >
                  <option value="standard">
                    Standard Delivery
                  </option>

                  <option value="express">
                    Express Delivery
                  </option>
                </select>
              </div>

              {/* NOTE */}
              <div className="mt-8">
                <p className="text-gray-300 mb-4">
                  Order Note
                </p>

                <textarea
                  rows="4"
                  value={orderNote}
                  onChange={(e) =>
                    setOrderNote(
                      e.target
                        .value
                    )
                  }
                  placeholder="Add delivery instructions..."
                  className="w-full bg-black/30 border border-white/20 rounded-2xl px-5 py-4 outline-none resize-none"
                />
              </div>

              {/* PRICE */}
              <div className="space-y-6 mt-10">
                <div className="flex justify-between text-lg">
                  <p className="text-gray-300">
                    Subtotal
                  </p>

                  <p>
                    ₹ {subtotal}
                  </p>
                </div>

                <div className="flex justify-between text-lg">
                  <p className="text-gray-300">
                    GST (18%)
                  </p>

                  <p>
                    ₹ {gst}
                  </p>
                </div>

                <div className="flex justify-between text-lg">
                  <p className="text-gray-300">
                    Delivery
                  </p>

                  <p>
                    ₹{" "}
                    {
                      deliveryCharge
                    }
                  </p>
                </div>

                <div className="flex justify-between text-lg">
                  <p className="text-gray-300">
                    Discount
                  </p>

                  <p className="text-green-400">
                    - ₹ {discount}
                  </p>
                </div>

                <div className="flex justify-between text-lg">
                  <p className="text-gray-300">
                    Cashback
                  </p>

                  <p className="text-yellow-400">
                    ₹ {cashback}
                  </p>
                </div>

                <div className="border-t border-white/20 pt-6 flex justify-between">
                  <h3 className="text-3xl font-bold">
                    Final Total
                  </h3>

                  <h3 className="text-4xl font-extrabold text-green-400">
                    ₹
                    {
                      finalAmount
                    }
                  </h3>
                </div>
              </div>

              {/* SAVINGS */}
              <div className="mt-10 bg-black/20 rounded-3xl p-6">
                <h2 className="text-2xl font-bold">
                  Your Savings 💸
                </h2>

                <div className="mt-5 space-y-4">
                  <div className="flex justify-between">
                    <p className="text-gray-400">
                      Coupon Discount
                    </p>

                    <p className="text-green-400 font-bold">
                      ₹ {discount}
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <p className="text-gray-400">
                      Smart Savings
                    </p>

                    <p className="text-green-400 font-bold">
                      ₹
                      {
                        saveAmount
                      }
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <p className="text-gray-400">
                      Loyalty Points
                    </p>

                    <p className="text-yellow-400 font-bold">
                      {
                        loyaltyPoints
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* FEATURES */}
              <div className="mt-10 space-y-4">
                <div className="bg-black/20 rounded-2xl p-4">
                  ⚡ Instant
                  Checkout
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  🔒 Secure Razorpay
                  Payment
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  🚚 Fast Delivery
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  💯 Premium Product
                  Quality
                </div>

                <div className="bg-black/20 rounded-2xl p-4">
                  🤖 AI Smart
                  Shopping
                </div>
              </div>

              {/* PAYMENT */}
              <button
                onClick={
                  handlePayment
                }
                disabled={
                  paymentLoading
                }
                className="w-full mt-10 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-105 disabled:opacity-50"
              >
                {paymentLoading
                  ? "Processing..."
                  : "Proceed To Payment 💳"}
              </button>

              <p className="text-center text-gray-400 text-sm mt-5">
                100% Secure Payments
                • SmartShop AI
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
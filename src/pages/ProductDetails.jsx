import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import {
  getProduct,
} from "../api/productApi";

import {
  addToCart,
} from "../api/cartApi";

import {
  addWishlist,
} from "../api/wishlistApi";

import {
  addReview,
  getReviews,
} from "../api/reviewApi";

import adminBg from "../assets/admin-bg.png";

import {
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
} from "react-icons/fa";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [reviews, setReviews] =
    useState([]);

  const [rating, setRating] =
    useState("");

  const [comment, setComment] =
    useState("");

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct =
    async () => {
      try {
        const res =
          await getProduct(id);

        setProduct(res.data);
      } catch (err) {
        console.log(err);
      }
    };

  const fetchReviews =
    async () => {
      try {
        const res =
          await getReviews(id);

        setReviews(res.data || []);
      } catch (err) {
        console.log(err);
      }
    };

  const handleAddToCart =
    async () => {
      try {
        const userId =
          localStorage.getItem(
            "userId"
          );

        if (!userId) {
          alert(
            "Please Login First"
          );
          return;
        }

        await addToCart({
          userId,
          productId:
            product._id,
          quantity: 1,
        });

        alert(
          "Added To Cart 🛒"
        );
      } catch (err) {
        console.log(err);
      }
    };

  const handleWishlist =
    async () => {
      try {
        const userId =
          localStorage.getItem(
            "userId"
          );

        if (!userId) {
          alert(
            "Please Login First"
          );
          return;
        }

        await addWishlist({
          userId,
          productId:
            product._id,
        });

        alert(
          "Added To Wishlist ❤️"
        );
      } catch (err) {
        console.log(err);
      }
    };

  const handleReview =
    async () => {
      if (
        !rating ||
        !comment
      ) {
        alert(
          "Please add rating and comment ❌"
        );

        return;
      }

      try {
        const userId =
          localStorage.getItem(
            "userId"
          );

        if (!userId) {
          alert(
            "Please Login First"
          );

          return;
        }

        await addReview({
          productId: id,
          userId,
          rating:
            Number(rating),
          comment,
        });

        alert(
          "Review Added ⭐"
        );

        setRating("");
        setComment("");

        fetchReviews();
      } catch (err) {
        console.log(err);
      }
    };

  if (!product) {
    return (
      <h1 className="text-white text-center mt-20 text-4xl">
        Loading...
      </h1>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.85),
          rgba(0,0,0,0.92)
        ), url(${adminBg})`,
      }}
    >
      {/* PRODUCT */}
      <div className="grid md:grid-cols-2 gap-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

        {/* IMAGE */}
        <div>
          <img
            src={
              product.image ||
              "https://via.placeholder.com/500"
            }
            alt={
              product.name
            }
            className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
          />
        </div>

        {/* DETAILS */}
        <div className="text-white">

          <span className="bg-green-500/20 border border-green-400/20 text-green-300 px-4 py-2 rounded-full text-sm">
            {product.category}
          </span>

          <h1 className="text-5xl font-extrabold mt-6">
            {product.name}
          </h1>

          <p className="text-4xl font-bold text-green-400 mt-6">
            ₹ {product.price}
          </p>

          <div className="flex items-center gap-3 mt-5">

            <div className="flex text-yellow-400 text-2xl">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar className="text-gray-500" />
            </div>

            <p className="text-gray-300">
              ({reviews.length} Reviews)
            </p>

          </div>

          <div className="mt-6">
            <span className="bg-green-500/20 border border-green-400/20 text-green-300 px-5 py-2 rounded-full">
              In Stock ✅
            </span>
          </div>

          <p className="mt-8 text-gray-300 text-lg leading-8">
            {product.description}
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">

            <button
              onClick={
                handleAddToCart
              }
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105"
            >
              <FaShoppingCart />
              Add To Cart
            </button>

            <button
              onClick={
                handleWishlist
              }
              className="flex items-center gap-3 bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105"
            >
              <FaHeart />
              Wishlist
            </button>

          </div>
        </div>
      </div>

      {/* REVIEW SECTION */}
      <div className="mt-16 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

        <h2 className="text-4xl font-extrabold text-white mb-8 tracking-[4px]">
          CUSTOMER REVIEWS ⭐
        </h2>

        {/* ADD REVIEW */}
        <div className="grid gap-5 mb-12">

          <select
            value={rating}
            onChange={(e) =>
              setRating(
                e.target.value
              )
            }
            className="bg-white text-black p-4 rounded-2xl outline-none"
          >
            <option value="">
              Select Rating
            </option>

            <option value="5">
              ⭐⭐⭐⭐⭐
            </option>

            <option value="4">
              ⭐⭐⭐⭐
            </option>

            <option value="3">
              ⭐⭐⭐
            </option>

            <option value="2">
              ⭐⭐
            </option>

            <option value="1">
              ⭐
            </option>
          </select>

          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) =>
              setComment(
                e.target.value
              )
            }
            className="bg-white/10 border border-white/20 text-white placeholder-gray-300 p-4 rounded-2xl outline-none h-36"
          />

          <button
            onClick={
              handleReview
            }
            className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white py-4 rounded-2xl font-bold shadow-xl"
          >
            Submit Review
          </button>

        </div>

        {/* REVIEW LIST */}
        <div className="space-y-6">

          {reviews.length === 0 ? (
            <div className="text-center text-gray-400 text-xl py-10">
              No Reviews Yet 😢
            </div>
          ) : (
            reviews.map(
              (review) => (
                <div
                  key={
                    review._id
                  }
                  className="bg-white/10 border border-white/20 rounded-3xl p-6 text-white backdrop-blur-xl"
                >

                  <div className="flex items-center justify-between flex-wrap gap-4">

                    <div className="flex items-center gap-4">

                      <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center">
                        <FaUserCircle className="text-3xl text-green-400" />
                      </div>

                      <div>
                        <h2 className="text-xl font-bold">
                          {review
                            .userId
                            ?.name ||
                            "User"}
                        </h2>

                        <p className="text-gray-400 text-sm">
                          Verified Buyer
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center gap-1 text-yellow-400 text-xl">

                      {[...Array(
                        Number(
                          review.rating
                        )
                      )].map(
                        (_, i) => (
                          <FaStar
                            key={i}
                          />
                        )
                      )}

                    </div>

                  </div>

                  <p className="mt-6 text-gray-300 leading-8 text-lg">
                    {
                      review.comment
                    }
                  </p>

                </div>
              )
            )
          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
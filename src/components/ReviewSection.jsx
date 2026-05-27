import {
  useState,
} from "react";

import {
  FaStar,
} from "react-icons/fa";

function ReviewSection() {

  const [reviews, setReviews] =
    useState([
      {
        name: "Ziya",
        rating: 5,
        comment:
          "Amazing Product 🔥",
      },

      {
        name: "Rahul",
        rating: 4,
        comment:
          "Very good quality 👍",
      },
    ]);

  const [formData, setFormData] =
    useState({
      name: "",
      rating: 5,
      comment: "",
    });

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    setReviews([
      ...reviews,
      formData,
    ]);

    setFormData({
      name: "",
      rating: 5,
      comment: "",
    });
  };

  return (
    <div className="mt-16">

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-white mb-8">
        Customer Reviews ⭐
      </h1>

      {/* REVIEW FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 mb-10"
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full bg-black/30 text-white border border-white/20 p-4 rounded-2xl mb-4 outline-none"
        />

        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          className="w-full bg-black text-white border border-white/20 p-4 rounded-2xl mb-4 outline-none"
        >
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
          name="comment"
          placeholder="Write your review..."
          value={formData.comment}
          onChange={handleChange}
          rows="4"
          className="w-full bg-black/30 text-white border border-white/20 p-4 rounded-2xl outline-none"
        ></textarea>

        <button className="mt-5 bg-green-500 hover:bg-green-600 transition-all duration-300 text-white px-8 py-4 rounded-2xl font-bold">
          Submit Review 🚀
        </button>
      </form>

      {/* REVIEWS */}
      <div className="space-y-6">

        {reviews.map(
          (
            review,
            index
          ) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white"
            >

              <div className="flex items-center justify-between">

                <h2 className="text-2xl font-bold">
                  {review.name}
                </h2>

                <div className="flex">
                  {[
                    ...Array(
                      Number(
                        review.rating
                      )
                    ),
                  ].map(
                    (
                      _,
                      i
                    ) => (
                      <FaStar
                        key={i}
                        className="text-yellow-400"
                      />
                    )
                  )}
                </div>

              </div>

              <p className="text-gray-300 mt-4 leading-8">
                {review.comment}
              </p>

            </div>
          )
        )}

      </div>
    </div>
  );
}

export default ReviewSection;
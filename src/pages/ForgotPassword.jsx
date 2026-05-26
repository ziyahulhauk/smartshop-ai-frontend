import {
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  FaEnvelope,
  FaArrowLeft,
  FaPaperPlane,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import adminBg from "../assets/admin-bg.png";

function ForgotPassword() {
  const [
    email,
    setEmail,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    success,
    setSuccess,
  ] = useState("");

  const [
    error,
    setError,
  ] = useState("");

  const validateEmail =
    (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      );
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      setError("");
      setSuccess("");

      if (!email) {
        setError(
          "Please Enter Email ❌"
        );

        return;
      }

      if (
        !validateEmail(
          email
        )
      ) {
        setError(
          "Invalid Email Address ❌"
        );

        return;
      }

      try {
        setLoading(true);

        // API CALL
        // await forgotPassword(email)

        setTimeout(() => {
          setSuccess(
            "Password Reset Link Sent To Your Email ✅"
          );

          setEmail("");
        }, 1500);

      } catch (err) {
        console.log(err);

        setError(
          "Something Went Wrong ❌"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-10 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.88),
          rgba(0,0,0,0.95)
        ), url(${adminBg})`,
      }}
    >
      <div className="w-full max-w-2xl">

        {/* CARD */}
        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-8 md:p-12 text-white">

          {/* TOP */}
          <div className="text-center">

            <div className="w-28 h-28 rounded-full bg-blue-500/20 border border-blue-400/20 flex items-center justify-center mx-auto">
              <FaShieldAlt className="text-5xl text-blue-400" />
            </div>

            <h1 className="text-5xl font-extrabold mt-8">
              Forgot Password
            </h1>

            <p className="text-gray-300 text-lg mt-5 leading-8">
              Enter your email
              address and we
              will send you a
              secure password
              reset link.
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mt-8 bg-red-500/20 border border-red-400/30 text-red-300 p-4 rounded-2xl">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="mt-8 bg-green-500/20 border border-green-400/30 text-green-300 p-4 rounded-2xl flex items-center gap-3">
              <FaCheckCircle />

              {success}
            </div>
          )}

          {/* FORM */}
          <form
            onSubmit={
              handleSubmit
            }
            className="mt-10"
          >

            {/* EMAIL */}
            <div>
              <label className="block mb-3 text-gray-300 font-semibold">
                Email Address
              </label>

              <div className="flex items-center bg-black/30 border border-white/20 rounded-2xl px-5">

                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target
                        .value
                    )
                  }
                  className="w-full bg-transparent text-white placeholder-gray-400 p-5 outline-none"
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={
                loading
              }
              className="w-full mt-10 bg-green-500 hover:bg-green-600 transition-all duration-300 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {loading ? (
                "Sending Reset Link..."
              ) : (
                <>
                  <FaPaperPlane />

                  Send Reset Link
                </>
              )}
            </button>
          </form>

          {/* FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">

            <div className="bg-black/20 border border-white/10 rounded-2xl p-5 text-center">
              <h2 className="text-3xl">
                🔒
              </h2>

              <p className="text-gray-300 mt-3">
                Secure Reset
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-5 text-center">
              <h2 className="text-3xl">
                ⚡
              </h2>

              <p className="text-gray-300 mt-3">
                Instant Email
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-5 text-center">
              <h2 className="text-3xl">
                🛡️
              </h2>

              <p className="text-gray-300 mt-3">
                Protected Access
              </p>
            </div>
          </div>

          {/* LOGIN */}
          <div className="text-center mt-12">

            <p className="text-gray-400">
              Remember your
              password?
            </p>

            <Link to="/login">
              <button className="mt-5 bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mx-auto">
                <FaArrowLeft />

                Back To Login
              </button>
            </Link>
          </div>

          {/* FOOTER */}
          <div className="mt-10 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
            SmartShop AI ©
            2026 • Password
            Recovery System
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
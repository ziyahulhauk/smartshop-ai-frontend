import {
  useState,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  registerUser,
} from "../api/authApi";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaRocket,
  FaShieldAlt,
  FaCheckCircle,
  FaRobot,
} from "react-icons/fa";

import registerBg from "../assets/admin-bg.png";

function Register() {
  const navigate =
    useNavigate();

  const [
    formData,
    setFormData,
  ] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const [
    success,
    setSuccess,
  ] = useState("");

  const [
    passwordStrength,
    setPasswordStrength,
  ] = useState("");

  // HANDLE INPUT
  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

    // PASSWORD STRENGTH
    if (
      e.target.name ===
      "password"
    ) {
      const password =
        e.target.value;

      if (
        password.length < 6
      ) {
        setPasswordStrength(
          "Weak"
        );
      } else if (
        password.length <
        10
      ) {
        setPasswordStrength(
          "Medium"
        );
      } else {
        setPasswordStrength(
          "Strong"
        );
      }
    }
  };

  // REGISTER
  const handleSubmit =
    async (e) => {
      e.preventDefault();

      setError("");
      setSuccess("");

      if (
        !formData.name ||
        !formData.email ||
        !formData.password
      ) {
        setError(
          "All fields are required ❌"
        );

        return;
      }

      if (
        formData.password
          .length < 6
      ) {
        setError(
          "Password must be at least 6 characters ❌"
        );

        return;
      }

      try {
        setLoading(true);

        await registerUser(
          formData
        );

        setSuccess(
          "Registration Successful ✅"
        );

        setTimeout(() => {
          navigate(
            "/login"
          );
        }, 2000);

      } catch (err) {
        console.log(err);

        setError(
          err?.response?.data
            ?.message ||
            "Registration Failed ❌"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-5 py-10"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.88),
          rgba(0,0,0,0.95)
        ), url(${registerBg})`,
      }}
    >
      {/* CENTER REGISTER BOX */}
      <div className="w-full max-w-2xl">

        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-8 md:p-12 text-white">

          {/* TOP */}
          <div className="text-center">

            <div className="w-28 h-28 mx-auto rounded-full bg-green-500/20 border border-green-400/20 flex items-center justify-center shadow-2xl">
              <FaRobot className="text-6xl text-green-400" />
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold mt-8">
              SmartShop AI
            </h1>

            <p className="text-green-400 text-xl mt-4 font-semibold animate-pulse">
              Future Shopping Starts Here 🚀
            </p>

            <p className="text-gray-300 mt-5 text-lg leading-8">
              Create your
              intelligent
              shopping account
              and unlock premium
              AI powered
              experience,
              smart wishlist,
              secure checkout
              and futuristic
              shopping tools.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mt-10">

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaRocket className="text-3xl text-green-400 mx-auto" />

              <h2 className="text-2xl font-bold mt-3">
                24K+
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Orders
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaShieldAlt className="text-3xl text-blue-400 mx-auto" />

              <h2 className="text-2xl font-bold mt-3">
                100%
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Secure
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaCheckCircle className="text-3xl text-pink-400 mx-auto" />

              <h2 className="text-2xl font-bold mt-3">
                12K+
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Users
              </p>
            </div>

          </div>

          {/* ERROR */}
          {error && (
            <div className="mt-8 bg-red-500/20 border border-red-400/30 text-red-300 p-4 rounded-2xl">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="mt-8 bg-green-500/20 border border-green-400/30 text-green-300 p-4 rounded-2xl">
              {success}
            </div>
          )}

          {/* FORM */}
          <form
            onSubmit={
              handleSubmit
            }
            className="mt-10 space-y-6"
          >

            {/* NAME */}
            <div>
              <label className="block mb-3 text-gray-300 font-semibold">
                Full Name
              </label>

              <div className="flex items-center bg-black/30 border border-white/20 rounded-2xl px-5 focus-within:border-green-400 transition-all duration-300">
                <FaUser className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full bg-transparent text-white p-4 outline-none placeholder-gray-400"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block mb-3 text-gray-300 font-semibold">
                Email Address
              </label>

              <div className="flex items-center bg-black/30 border border-white/20 rounded-2xl px-5 focus-within:border-green-400 transition-all duration-300">
                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={
                    formData.email
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full bg-transparent text-white p-4 outline-none placeholder-gray-400"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block mb-3 text-gray-300 font-semibold">
                Password
              </label>

              <div className="flex items-center bg-black/30 border border-white/20 rounded-2xl px-5 focus-within:border-green-400 transition-all duration-300">
                <FaLock className="text-gray-400" />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Enter your password"
                  value={
                    formData.password
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full bg-transparent text-white p-4 outline-none placeholder-gray-400"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="text-gray-400 text-xl"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>

              {/* PASSWORD STRENGTH */}
              {formData.password && (
                <div className="mt-3 flex items-center justify-between">

                  <p className="text-gray-400 text-sm">
                    Password Strength
                  </p>

                  <p
                    className={`font-bold ${
                      passwordStrength ===
                      "Weak"
                        ? "text-red-400"
                        : passwordStrength ===
                          "Medium"
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}
                  >
                    {
                      passwordStrength
                    }
                  </p>
                </div>
              )}
            </div>

            {/* TERMS */}
            <div className="flex items-center gap-3 text-gray-300 text-sm">
              <input
                type="checkbox"
                required
                className="w-4 h-4"
              />

              <p>
                I agree to the
                Terms &
                Conditions and
                Privacy Policy
              </p>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-[1.02] disabled:opacity-50"
            >
              {loading
                ? "Creating Account..."
                : "Create Account 🚀"}
            </button>

          </form>

          {/* LOGIN */}
          <div className="text-center mt-10">

            <p className="text-gray-400 text-lg">
              Already have an
              account?
            </p>

            <Link to="/login">
              <button className="mt-5 bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 px-8 py-4 rounded-2xl font-bold hover:scale-105">
                Login Instead 🔑
              </button>
            </Link>

          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-3 gap-4 mt-12">

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
              <h2 className="text-green-400 text-3xl">
                🤖
              </h2>

              <p className="text-sm text-gray-300 mt-2">
                AI Powered
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
              <h2 className="text-blue-400 text-3xl">
                🔒
              </h2>

              <p className="text-sm text-gray-300 mt-2">
                Secure Access
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
              <h2 className="text-pink-400 text-3xl">
                ⚡
              </h2>

              <p className="text-sm text-gray-300 mt-2">
                Fast Setup
              </p>
            </div>

          </div>

          {/* FOOTER */}
          <div className="mt-10 pt-6 border-t border-white/10 text-center text-gray-500 text-sm">
            SmartShop AI ©
            2026 • Intelligent
            Shopping Platform
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
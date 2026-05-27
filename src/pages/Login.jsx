import {
  useState,
  useEffect,
} from "react";

import axios from "axios";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  signInWithPopup,
} from "firebase/auth";

import {
  auth,
  googleProvider,
} from "../firebase";

import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaLock,
  FaEnvelope,
  FaUserCircle,
  FaRocket,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import {
  loginUser,
} from "../api/authApi";

import adminBg from "../assets/admin-bg.png";

function Login() {
  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [
    rememberMe,
    setRememberMe,
  ] = useState(false);

  const [
    currentText,
    setCurrentText,
  ] = useState(0);

  const texts = [
    "AI Powered Shopping 🤖",
    "Premium Products 🛍️",
    "Secure Payments 🔒",
    "Fast Delivery 🚚",
  ];

  useEffect(() => {
    const interval =
      setInterval(() => {
        setCurrentText(
          (prev) =>
            (prev + 1) %
            texts.length
        );
      }, 2500);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };



  const handleGoogleLogin =
  async () => {
    try {
      const result =
        await signInWithPopup(
          auth,
          googleProvider
        );

      const user =
        result.user;

      const userData = {
        name:
          user.displayName,

        email:
          user.email,

        image:
          user.photoURL,
      };

      // SEND TO BACKEND
      const res =
        await axios.post(
          "https://smartshop-ai-backend-8iff.onrender.com/api/auth/google",
          userData
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "userId",
        res.data.user._id
      );

      localStorage.setItem(
        "userName",
        res.data.user.name
      );

      localStorage.setItem(
        "userImage",
        res.data.user.image
      );

      alert(
        `Welcome ${res.data.user.name} 🎉`
      );

      navigate("/home");

    } catch (err) {
      console.log(err);

      alert(
        "Google Login Failed ❌"
      );
    }
  };


  const validateEmail =
    (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      );
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (
        !formData.email ||
        !formData.password
      ) {
        alert(
          "Please Fill All Fields ⚠️"
        );
        return;
      }

      if (
        !validateEmail(
          formData.email
        )
      ) {
        alert(
          "Invalid Email ❌"
        );
        return;
      }

      if (
        formData.password
          .length < 6
      ) {
        alert(
          "Password Must Be 6 Characters 🔒"
        );
        return;
      }

      try {
        setLoading(true);

        const res =
          await loginUser(
            formData
          );

        localStorage.setItem(
          "token",
          res.data.token
        );

        localStorage.setItem(
          "userId",
          res.data.user._id
        );

        localStorage.setItem(
          "userName",
          res.data.user.name
        );

        if (
          rememberMe
        ) {
          localStorage.setItem(
            "rememberMe",
            true
          );
        }

        alert(
          `Welcome Back ${res.data.user.name} 🎉`
        );

        navigate("/home");

      } catch (err) {
        console.log(err);

        alert(
          err?.response?.data
            ?.message ||
            "Login Failed ❌"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-5 py-10"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.82),
          rgba(0,0,0,0.92)
        ), url(${adminBg})`,
      }}
    >
      {/* CENTER LOGIN BOX */}
      <div className="w-full max-w-2xl">

        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-8 md:p-14">

          {/* LOGO */}
          <div className="text-center">

            <div className="w-28 h-28 mx-auto rounded-full bg-green-500/20 border border-green-400/20 flex items-center justify-center shadow-2xl">
              <FaUserCircle className="text-6xl text-green-400" />
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white mt-8">
              SmartShop AI
            </h1>

            <p className="text-green-400 text-xl mt-4 font-semibold animate-pulse">
              {
                texts[
                  currentText
                ]
              }
            </p>

            <p className="text-gray-300 mt-5 text-lg leading-8">
              Login to access
              your futuristic
              shopping dashboard,
              premium products,
              AI recommendations
              and secure checkout.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 mt-10">

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaRocket className="text-3xl text-green-400 mx-auto" />

              <h2 className="text-2xl font-bold text-white mt-3">
                24K+
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Orders
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaShieldAlt className="text-3xl text-blue-400 mx-auto" />

              <h2 className="text-2xl font-bold text-white mt-3">
                100%
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Secure
              </p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center">
              <FaCheckCircle className="text-3xl text-pink-400 mx-auto" />

              <h2 className="text-2xl font-bold text-white mt-3">
                12K+
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Users
              </p>
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={
              handleSubmit
            }
            className="mt-12"
          >

            {/* EMAIL */}
            <div className="mb-6">
              <label className="text-gray-300 block mb-3 font-semibold">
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
                  className="w-full bg-transparent text-white placeholder-gray-400 p-4 outline-none"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="mb-6">
              <label className="text-gray-300 block mb-3 font-semibold">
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
                  placeholder="Enter password"
                  value={
                    formData.password
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full bg-transparent text-white placeholder-gray-400 p-4 outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash className="text-gray-400 text-xl" />
                  ) : (
                    <FaEye className="text-gray-400 text-xl" />
                  )}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">

              <label className="flex items-center gap-3 text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    rememberMe
                  }
                  onChange={() =>
                    setRememberMe(
                      !rememberMe
                    )
                  }
                  className="w-5 h-5"
                />

                Remember Me
              </label>

             <Link to="/forgot-password">
  <button
    type="button"
    className="text-green-400 hover:text-green-300"
  >
    Forgot Password?
  </button>
</Link>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 text-white py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-105 disabled:opacity-50"
            >
              {loading
                ? "Logging In..."
                : "Login To SmartShop 🚀"}
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-4 my-10">
              <div className="flex-1 h-[1px] bg-white/20"></div>

              <p className="text-gray-400">
                OR
              </p>

              <div className="flex-1 h-[1px] bg-white/20"></div>
            </div>

            {/* GOOGLE */}
          <button
  type="button"
  onClick={
    handleGoogleLogin
  }
  className="w-full relative overflow-hidden bg-white hover:bg-gray-100 text-black py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-4 transition-all duration-300 shadow-2xl border border-gray-200 hover:shadow-white/20 hover:scale-[1.02]"
>
  <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-200">
    <FaGoogle className="text-[#EA4335] text-2xl" />
  </div>

  <span>
    Continue with Google
  </span>
</button>

            {/* REGISTER */}
            <div className="text-center mt-10">
              <p className="text-gray-300 text-lg">
                Don't have an account?
              </p>

              <Link to="/register">
                <button
                  type="button"
                  className="mt-5 bg-blue-500 hover:bg-blue-600 transition-all duration-300 px-8 py-4 rounded-2xl text-white font-bold shadow-xl hover:scale-105"
                >
                  Create New Account ✨
                </button>
              </Link>
            </div>

            {/* BOTTOM FEATURES */}
            <div className="grid grid-cols-3 gap-4 mt-12">

              <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
                <h2 className="text-green-400 text-3xl">
                  🔒
                </h2>

                <p className="text-sm text-gray-300 mt-2">
                  Secure Login
                </p>
              </div>

              <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
                <h2 className="text-blue-400 text-3xl">
                  ⚡
                </h2>

                <p className="text-sm text-gray-300 mt-2">
                  Fast Access
                </p>
              </div>

              <div className="bg-black/20 border border-white/10 rounded-2xl p-4 text-center hover:scale-105 transition-all duration-300">
                <h2 className="text-pink-400 text-3xl">
                  🤖
                </h2>

                <p className="text-sm text-gray-300 mt-2">
                  AI Powered
                </p>
              </div>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
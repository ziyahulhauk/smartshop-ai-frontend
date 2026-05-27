import {
  useEffect,
  useState,
  useRef,
} from "react";

import axios from "axios";

import {
  FaPlus,
  FaTrash,
  FaRobot,
  FaUser,
  FaPaperPlane,
  FaBolt,
  FaHistory,
  FaComments,
  FaShoppingBag,
  FaMoon,
  FaSearch,
  FaMicrophone,
  FaArrowDown,
} from "react-icons/fa";

function AIChat() {
  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const [chats, setChats] =
    useState([]);

  const [
    currentChatId,
    setCurrentChatId,
  ] = useState(null);

  const [loading, setLoading] =
    useState(false);

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(true);

  const [
    typingText,
    setTypingText,
  ] = useState("");

  const [
    searchChat,
    setSearchChat,
  ] = useState("");

  const [
    aiThinking,
    setAiThinking,
  ] = useState(false);

  const [
    totalQuestions,
    setTotalQuestions,
  ] = useState(0);

  const [
    todayMessages,
    setTodayMessages,
  ] = useState(0);

  const [
    suggestions,
    setSuggestions,
  ] = useState([
    "Best gaming laptop under ₹70000",
    "Suggest premium shoes",
    "Top AI gadgets in 2026",
    "Best smartphones for gaming",
    "How to improve shopping experience?",
    "Best fashion products",
  ]);

  const messagesEndRef =
    useRef(null);

  const userId =
    localStorage.getItem(
      "userId"
    );

  // AUTO SCROLL
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom =
    () => {
      messagesEndRef.current?.
        scrollIntoView({
          behavior: "smooth",
        });
    };

  // LOAD CHATS
  useEffect(() => {
    if (userId) {
      fetchChats();

      const savedChatId =
        localStorage.getItem(
          "currentChatId"
        );

      if (savedChatId) {
        loadCurrentChat(
          savedChatId
        );
      }
    }
  }, [userId]);

  // STATS
  useEffect(() => {
    const total =
      messages.filter(
        (msg) =>
          msg.role === "user"
      ).length;

    setTotalQuestions(
      total
    );

    setTodayMessages(
      messages.length
    );
  }, [messages]);

  // FETCH CHATS
  const fetchChats =
    async () => {
      try {
        const res =
          await axios.get(
            `https://smartshop-ai-backend-8iff.onrender.com/api/chats/${userId}`
          );

        setChats(
          res.data || []
        );
      } catch (err) {
        console.log(err);
      }
    };

  // LOAD CURRENT CHAT
  const loadCurrentChat =
    async (chatId) => {
      try {
        const res =
          await axios.get(
            `https://smartshop-ai-backend-8iff.onrender.com/api/chats/${userId}`
          );

        const chat =
          res.data.find(
            (c) =>
              c._id ===
              chatId
          );

        if (chat) {
          setCurrentChatId(
            chat._id
          );

          setMessages(
            chat.messages
          );
        }
      } catch (err) {
        console.log(err);
      }
    };

  // CREATE CHAT
  const createNewChat =
    async () => {
      try {
        const res =
          await axios.post(
            "https://smartshop-ai-backend-8iff.onrender.com/api/chats/create",
            {
              userId,
            }
          );

        setCurrentChatId(
          res.data._id
        );

        setMessages([]);

        localStorage.setItem(
          "currentChatId",
          res.data._id
        );

        fetchChats();
      } catch (err) {
        console.log(err);
      }
    };

  // OPEN CHAT
  const openChat = (
    chat
  ) => {
    setCurrentChatId(
      chat._id
    );

    setMessages(
      chat.messages
    );

    localStorage.setItem(
      "currentChatId",
      chat._id
    );
  };

  // DELETE CHAT
  const deleteChat =
    async (chatId) => {
      try {
        await axios.delete(
          `https://smartshop-ai-backend-8iff.onrender.com/api/chats/${chatId}`
        );

        if (
          currentChatId ===
          chatId
        ) {
          setMessages([]);
          setCurrentChatId(
            null
          );
        }

        fetchChats();
      } catch (err) {
        console.log(err);
      }
    };

  // TYPING EFFECT
  const typeMessage =
    async (
      text,
      callback
    ) => {
      let current = "";

      for (
        let i = 0;
        i < text.length;
        i++
      ) {
        current += text[i];

        setTypingText(
          current
        );

        await new Promise(
          (resolve) =>
            setTimeout(
              resolve,
              10
            )
        );
      }

      callback();
    };

  // SEND MESSAGE
  const sendMessage =
    async (
      customMessage
    ) => {
      const finalMessage =
        customMessage ||
        message;

      if (
        !finalMessage.trim()
      )
        return;

      setLoading(true);

      setAiThinking(true);

      let activeChatId =
        currentChatId;

      // AUTO CREATE CHAT
      if (!activeChatId) {
        try {
          const newChat =
            await axios.post(
              "https://smartshop-ai-backend-8iff.onrender.com/api/chats/create",
              {
                userId,
              }
            );

          activeChatId =
            newChat.data._id;

          setCurrentChatId(
            activeChatId
          );

          localStorage.setItem(
            "currentChatId",
            activeChatId
          );

          fetchChats();
        } catch (err) {
          console.log(err);
        }
      }

      const userMessage = {
        role: "user",
        content:
          finalMessage,
      };

      setMessages((prev) => [
        ...prev,
        userMessage,
      ]);

      setMessage("");

      try {
        // SAVE USER MESSAGE
        await axios.post(
          "https://smartshop-ai-backend-8iff.onrender.com/api/chats/message",
          {
            chatId:
              activeChatId,

            role: "user",

            content:
              finalMessage,
          }
        );

        // AI RESPONSE
        const aiRes =
          await axios.post(
            "https://smartshop-ai-backend-8iff.onrender.com/api/ai/chat",
            {
              message:
                finalMessage,
            }
          );

        const aiReply =
          aiRes.data.reply;

        await typeMessage(
          aiReply,
          () => {
            const aiMessage = {
              role:
                "assistant",

              content:
                aiReply,
            };

            setMessages(
              (prev) => [
                ...prev,
                aiMessage,
              ]
            );

            setTypingText(
              ""
            );
          }
        );

        // SAVE AI
        await axios.post(
          "https://smartshop-ai-backend-8iff.onrender.com/api/chats/message",
          {
            chatId:
              activeChatId,

            role:
              "assistant",

            content:
              aiReply,
          }
        );

        fetchChats();
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);

        setAiThinking(false);
      }
    };

  // FILTER CHATS
  const filteredChats =
    chats.filter((chat) =>
      chat.title
        ?.toLowerCase()
        .includes(
          searchChat.toLowerCase()
        )
    );

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">

      {/* SIDEBAR */}
      <div
        className={`${
          sidebarOpen
            ? "w-80"
            : "w-0"
        } transition-all duration-500 bg-black border-r border-white/10 overflow-hidden`}
      >
        <div className="p-5">

          {/* LOGO */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-green-400">
                SmartShop AI
              </h1>

              <p className="text-gray-400 mt-2">
                Futuristic Assistant
              </p>
            </div>

            <button
              onClick={() =>
                setSidebarOpen(
                  false
                )
              }
              className="bg-white/10 p-3 rounded-xl hover:bg-white/20"
            >
              <FaMoon />
            </button>
          </div>

          {/* NEW CHAT */}
          <button
            onClick={
              createNewChat
            }
            className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 p-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-2xl hover:scale-105"
          >
            <FaPlus />
            New Chat
          </button>

          {/* SEARCH */}
          <div className="mt-6 relative">
            <FaSearch className="absolute top-5 left-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search chats..."
              value={
                searchChat
              }
              onChange={(e) =>
                setSearchChat(
                  e.target
                    .value
                )
              }
              className="w-full bg-white/10 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none"
            />
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
              <p className="text-gray-400 text-sm">
                Questions
              </p>

              <h2 className="text-3xl font-bold text-green-400 mt-2">
                {
                  totalQuestions
                }
              </h2>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
              <p className="text-gray-400 text-sm">
                Messages
              </p>

              <h2 className="text-3xl font-bold text-blue-400 mt-2">
                {
                  todayMessages
                }
              </h2>
            </div>
          </div>

          {/* HISTORY */}
          <div className="mt-10">
            <div className="flex items-center gap-3 mb-5">
              <FaHistory className="text-green-400" />

              <h2 className="text-xl font-bold">
                Chat History
              </h2>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2">
              {filteredChats.map(
                (chat) => (
                  <div
                    key={
                      chat._id
                    }
                    className={`group p-4 rounded-2xl cursor-pointer border ${
                      currentChatId ===
                      chat._id
                        ? "bg-green-500/20 border-green-500"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">

                      <div
                        className="flex-1"
                        onClick={() =>
                          openChat(
                            chat
                          )
                        }
                      >
                        <p className="font-semibold truncate">
                          {
                            chat.title
                          }
                        </p>

                        <p className="text-gray-400 text-sm mt-1">
                          {
                            chat
                              .messages
                              ?.length
                          }{" "}
                          messages
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          deleteChat(
                            chat._id
                          )
                        }
                        className="opacity-0 group-hover:opacity-100 bg-red-500 hover:bg-red-600 transition-all duration-300 p-2 rounded-lg"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <div className="border-b border-white/10 bg-black/40 backdrop-blur-xl px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-4">
            {!sidebarOpen && (
              <button
                onClick={() =>
                  setSidebarOpen(
                    true
                  )
                }
                className="bg-white/10 p-3 rounded-xl hover:bg-white/20"
              >
                <FaComments />
              </button>
            )}

            <div>
              <h1 className="text-3xl font-extrabold">
                SmartShop AI
              </h1>

              <p className="text-gray-400 mt-1">
                AI Powered Shopping Assistant
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">

            <div className="bg-green-500/20 border border-green-500/30 px-5 py-3 rounded-2xl">
              ⚡ AI Online
            </div>

            <div className="bg-blue-500/20 border border-blue-500/30 px-5 py-3 rounded-2xl">
              🤖 Smart Assistant
            </div>
          </div>
        </div>

        {/* WELCOME */}
        {messages.length ===
          0 && (
          <div className="px-10 pt-10">

            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-white/10 rounded-3xl p-10">

              <h1 className="text-6xl font-extrabold leading-tight">
                Welcome To
                <br />
                SmartShop AI
              </h1>

              <p className="text-gray-300 text-xl mt-6 max-w-4xl leading-10">
                Ask product
                recommendations,
                shopping tips,
                premium gadgets,
                fashion advice,
                AI shopping help
                and futuristic
                product discovery.
              </p>

              {/* QUICK ACTIONS */}
              <div className="grid md:grid-cols-3 gap-6 mt-10">

                <div className="bg-white/10 border border-white/10 rounded-3xl p-6">
                  <FaShoppingBag className="text-4xl text-green-400" />

                  <h2 className="text-2xl font-bold mt-5">
                    Product Search
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Discover trending
                    products instantly.
                  </p>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-3xl p-6">
                  <FaBolt className="text-4xl text-yellow-400" />

                  <h2 className="text-2xl font-bold mt-5">
                    Smart AI
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Intelligent AI
                    shopping assistant.
                  </p>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-3xl p-6">
                  <FaRobot className="text-4xl text-blue-400" />

                  <h2 className="text-2xl font-bold mt-5">
                    Recommendations
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Personalized AI
                    product suggestions.
                  </p>
                </div>
              </div>

              {/* SUGGESTIONS */}
              <div className="mt-14">
                <h2 className="text-3xl font-bold mb-6">
                  Quick Suggestions
                </h2>

                <div className="flex flex-wrap gap-4">
                  {suggestions.map(
                    (
                      item,
                      index
                    ) => (
                      <button
                        key={index}
                        onClick={() =>
                          sendMessage(
                            item
                          )
                        }
                        className="bg-white/10 hover:bg-green-500 transition-all duration-300 px-6 py-4 rounded-2xl border border-white/10 hover:scale-105"
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">

          {messages.map(
            (
              msg,
              index
            ) => (
              <div
                key={index}
                className={`flex ${
                  msg.role ===
                  "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-3xl p-6 shadow-2xl ${
                    msg.role ===
                    "user"
                      ? "bg-green-500"
                      : "bg-white/10 border border-white/10"
                  }`}
                >
                  <div className="flex items-start gap-4">

                    <div
                      className={`p-3 rounded-2xl ${
                        msg.role ===
                        "user"
                          ? "bg-white/20"
                          : "bg-green-500/20"
                      }`}
                    >
                      {msg.role ===
                      "user" ? (
                        <FaUser />
                      ) : (
                        <FaRobot />
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="text-lg leading-9 whitespace-pre-wrap">
                        {
                          msg.content
                        }
                      </p>

                      <div className="mt-5 flex items-center gap-3">

                        <span className="text-xs text-gray-300">
                          {msg.role ===
                          "user"
                            ? "You"
                            : "SmartShop AI"}
                        </span>

                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>

                        <span className="text-xs text-gray-400">
                          Just now
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}

          {/* TYPING */}
          {aiThinking && (
            <div className="flex justify-start">

              <div className="bg-white/10 border border-white/10 rounded-3xl p-6 max-w-[80%]">

                <div className="flex items-start gap-4">

                  <div className="bg-green-500/20 p-3 rounded-2xl">
                    <FaRobot />
                  </div>

                  <div>
                    <p className="text-lg leading-9 whitespace-pre-wrap">
                      {typingText ||
                        "Thinking..."}
                    </p>

                    <div className="flex gap-2 mt-5">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>

                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce delay-100"></div>

                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            ref={
              messagesEndRef
            }
          />
        </div>

        {/* INPUT */}
        <div className="border-t border-white/10 bg-black/40 backdrop-blur-xl p-5">

          <div className="flex items-center gap-4">

            <button className="bg-white/10 hover:bg-white/20 transition-all duration-300 p-4 rounded-2xl">
              <FaMicrophone />
            </button>

            <input
              type="text"
              placeholder="Ask SmartShop AI anything..."
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
              onKeyDown={(e) => {
                if (
                  e.key ===
                    "Enter" &&
                  !loading
                ) {
                  sendMessage();
                }
              }}
              className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-5 outline-none text-lg"
            />

            <button
              onClick={
                sendMessage
              }
              disabled={
                loading
              }
              className="bg-green-500 hover:bg-green-600 transition-all duration-300 px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 disabled:opacity-50 flex items-center gap-3"
            >
              {loading
                ? "Sending..."
                : "Send"}

              <FaPaperPlane />
            </button>
          </div>

          {/* FOOTER */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

            <div className="flex flex-wrap gap-3">

              <div className="bg-white/10 px-4 py-2 rounded-xl text-sm">
                ⚡ Fast AI Responses
              </div>

              <div className="bg-white/10 px-4 py-2 rounded-xl text-sm">
                🔒 Secure Chat
              </div>

              <div className="bg-white/10 px-4 py-2 rounded-xl text-sm">
                🤖 AI Shopping Assistant
              </div>
            </div>

            <button
              onClick={
                scrollToBottom
              }
              className="bg-green-500 hover:bg-green-600 transition-all duration-300 p-3 rounded-xl"
            >
              <FaArrowDown />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIChat;
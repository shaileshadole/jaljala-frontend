import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Loader from "./Loader";
import "./Chatbox.css";
import Modal from "./Modal";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import img from "../../public/logo2.png";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const apiUrl = import.meta.env.VITE_API_URL;

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    scrollToBottom();
  }, [chat, loading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Function to simulate typing effect
  const typeWriterEffect = (fullText) => {
    return new Promise((resolve) => {
      let i = 0;
      const interval = setInterval(() => {
        setChat((prev) => {
          const lastMsg = prev[prev.length - 1];
          if (!lastMsg || lastMsg.sender !== "bot") return [...prev];
          const updatedText = fullText.substring(0, i + 1);
          return [...prev.slice(0, -1), { sender: "bot", text: updatedText }];
        });
        i++;
        if (i === fullText.length) {
          clearInterval(interval);
          resolve();
        }
      }, 15); // speed: 30ms per letter (adjust as needed)
    });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = message.trim();
    setChat([...chat, { sender: "user", text: userMessage }]);
    setMessage("");

    try {
      setLoading(true);
      const res = await axios.post(
        `${apiUrl}/chat`,
        { message: userMessage },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      // Add empty bot message first
      setChat((prev) => [...prev, { sender: "bot", text: "" }]);

      // Animate typing
      await typeWriterEffect(res.data.reply);
    } catch (err) {
      console.error(err);
      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, I'm having trouble connecting to the server. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chat-header">
        <div className="chat-title">
          <span className="bot-icon">
            <img src={img} alt="Jaljala AI Logo" />
          </span>
          <h2>Jaljala AI</h2>
        </div>
        <div className="chat-subtitle">How can I help you today?</div>
      </div>

      <div className="chat-messages">
        {chat.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">💬</div>
            <p>Start a conversation with Jaljala AI</p>
          </div>
        )}

        {chat.map((c, i) => (
          <div key={i} className={`message ${c.sender}-message`}>
            <div className="message-content">
              <div className="message-text">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {c.text}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ))}

        {loading && chat[chat.length - 1]?.sender !== "bot" && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="thinking">
                <span>Jaljala is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={sendMessage}>
        <div className="input-container">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!message.trim() || loading}
            className="send-button"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22 2L11 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 2L15 22L11 13L2 9L22 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

export default Chatbot;

import { useState } from "react";
import axios from "axios";
import Loader from "./Loader";
import "./Chatbox.css";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault(); // Prevent form reload
    if (!message) return;
    setChat([...chat, { sender: "user", text: message }]);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/chat",
        { message },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      setChat((prev) => [...prev, { sender: "bot", text: res.data.reply }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setMessage("_");
    }
  };

  return (
    <div className="chatbot-container">
      <h2>🤖 Gemini Chatbot</h2>
      <div style={{ border: "1px solid #ddd", padding: 10, minHeight: 300 }}>
        

        {chat.map((c, i) => (
          <p
          key={i}
          style={{ textAlign: c.sender === "user" ? "right" : "left" }}
          >
            <b>{c.sender}:</b> {c.text}
          </p>
        ))}
        { loading ? <Loader /> : null  }
      </div>
      <form>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: "80%", padding: 10 }}
        />
        <button type="submit" onClick={sendMessage} style={{ padding: 10 }}>
          Send
        </button>
      </form>
    </div>
  );
}

export default Chatbot;

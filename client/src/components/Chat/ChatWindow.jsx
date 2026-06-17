import { useState } from "react";
import { messages as initialMessages } from "../../utils/mockData";

function ChatWindow() {
  const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState("");

  function sendMessage(event) {
    event.preventDefault();
    if (!text.trim()) return;
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), sender: "You", text: text.trim(), time: "Now" },
    ]);
    setText("");
  }

  return (
    <section className="chat-window">
      <div className="chat-header">
        <div className="avatar">RV</div>
        <div>
          <h2>Rahul Verma</h2>
          <p>Matched for React.js and Photography</p>
        </div>
      </div>
      <div className="message-list">
        {messages.map((message) => (
          <div className={`message ${message.sender === "You" ? "message-own" : ""}`} key={message.id}>
            <span>{message.sender} · {message.time}</span>
            <p>{message.text}</p>
          </div>
        ))}
      </div>
      <form className="chat-form" onSubmit={sendMessage}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a swap message" />
        <button className="primary-button" type="submit">Send</button>
      </form>
    </section>
  );
}

export default ChatWindow;

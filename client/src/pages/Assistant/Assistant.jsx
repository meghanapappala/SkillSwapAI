import { useState } from "react";
import axios from "axios";

function Assistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/ai",
        {
          question,
        }
      );

      setAnswer(response.data.answer);
    } catch (error) {
      console.log(error);
      setAnswer("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Assistant</h1>

      <input
        type="text"
        placeholder="Ask anything..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "20px",
        }}
      />

      <button
        onClick={askAI}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
        }}
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>Answer</h3>

          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default Assistant;
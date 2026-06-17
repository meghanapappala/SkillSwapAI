import { useMemo, useState } from "react";
import { answerBeginnerQuestion, createRoadmap, suggestResources } from "../../services/aiService";

function AIAssistantPanel() {
  const [skill, setSkill] = useState("React.js");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Ask a beginner question and I will suggest a next step.");
  const roadmap = useMemo(() => createRoadmap(skill), [skill]);
  const resources = useMemo(() => suggestResources(skill), [skill]);

  return (
    <section className="ai-panel">
      <div className="section-heading">
        <p className="eyebrow">AI learning copilot</p>
        <h2>Plan a skill swap that turns learning into teaching.</h2>
      </div>
      <div className="form-grid">
        <label>
          Skill goal
          <input value={skill} onChange={(event) => setSkill(event.target.value)} />
        </label>
        <label>
          Beginner question
          <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="How do I start?" />
        </label>
      </div>
      <button className="primary-button" type="button" onClick={() => setAnswer(answerBeginnerQuestion(question))}>
        Ask assistant
      </button>
      <div className="split-grid">
        <div className="card">
          <h3>Personal roadmap</h3>
          <ol className="roadmap-list">
            {roadmap.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h3>Free resources</h3>
          {resources.map((resource) => (
            <p className="resource-row" key={resource.title}>
              <strong>{resource.title}</strong>
              <span>{resource.type} · {resource.level}</span>
            </p>
          ))}
        </div>
      </div>
      <div className="answer-box">{answer}</div>
    </section>
  );
}

export default AIAssistantPanel;

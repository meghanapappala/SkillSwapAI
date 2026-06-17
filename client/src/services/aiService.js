import { demoUsers, resources } from "../utils/mockData";

export function recommendPartners(user) {
  if (!user) return demoUsers.slice(1, 4);
  return demoUsers
    .filter((candidate) => candidate.id !== user.id)
    .map((candidate) => {
      const matchScore =
        candidate.skillsTeach.filter((skill) => user.skillsLearn.includes(skill)).length * 40 +
        candidate.skillsLearn.filter((skill) => user.skillsTeach.includes(skill)).length * 35 +
        Math.round(candidate.rating * 5);
      return { ...candidate, matchScore: Math.min(matchScore, 98) };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}

export function createRoadmap(skill) {
  const topic = skill || "React.js";
  return [
    `Understand the fundamentals of ${topic}`,
    "Practice with one tiny project and one peer review",
    "Book a 45-minute swap session with a matching mentor",
    "Teach the concept back with notes, examples, and questions",
    "Complete a capstone task and request feedback",
  ];
}

export function answerBeginnerQuestion(question) {
  if (!question.trim()) {
    return "Ask me about a skill, roadmap, project idea, or swap message.";
  }

  return `Start small: define what you want from "${question}", pick one free resource, then schedule a peer session where you teach back what you learned.`;
}

export function suggestResources(skill) {
  const needle = (skill || "").toLowerCase();
  return resources.filter((resource) => resource.title.toLowerCase().includes(needle)).length
    ? resources.filter((resource) => resource.title.toLowerCase().includes(needle))
    : resources;
}

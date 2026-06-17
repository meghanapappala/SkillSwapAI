export function buildRoadmap(skill = "React.js") {
  return [
    `Learn the core concepts of ${skill}`,
    "Practice with a small project",
    "Book a peer swap session",
    "Teach the concept back to your partner",
    "Collect feedback and complete a capstone",
  ];
}

export function recommendPartnersFor(user, candidates) {
  return candidates
    .filter((candidate) => String(candidate._id) !== String(user._id))
    .map((candidate) => {
      const teachesWanted = candidate.skillsTeach.filter((skill) => user.skillsLearn.includes(skill)).length;
      const learnsOffered = candidate.skillsLearn.filter((skill) => user.skillsTeach.includes(skill)).length;
      return {
        user: candidate,
        score: Math.min(98, teachesWanted * 45 + learnsOffered * 35 + Math.round(candidate.rating * 4)),
      };
    })
    .sort((a, b) => b.score - a.score);
}

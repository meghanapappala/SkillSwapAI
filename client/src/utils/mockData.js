export const skillCategories = [
  "React.js",
  "Photography",
  "Guitar",
  "Spanish",
  "Cooking",
  "UI Design",
  "Python",
  "Public Speaking",
];

export const demoUsers = [
  {
    id: "u1",
    name: "Meghana Rao",
    email: "meghana@skillswap.ai",
    location: "Hyderabad",
    rating: 4.9,
    avatar: "MR",
    skillsTeach: ["React.js", "Node.js", "UI Design"],
    skillsLearn: ["Photography", "Spanish"],
    badges: ["React Mentor", "Fast Responder", "Community Builder"],
    bio: "Frontend developer who likes turning complex ideas into friendly interfaces.",
    availability: "Weekday evenings",
  },
  {
    id: "u2",
    name: "Rahul Verma",
    email: "rahul@example.com",
    location: "Bengaluru",
    rating: 4.8,
    avatar: "RV",
    skillsTeach: ["Photography", "Video Editing"],
    skillsLearn: ["React.js", "Python"],
    badges: ["Lens Pro", "Top Rated"],
    bio: "Portrait photographer helping beginners master framing, light, and editing.",
    availability: "Saturday mornings",
  },
  {
    id: "u3",
    name: "Aisha Khan",
    email: "aisha@example.com",
    location: "Pune",
    rating: 4.7,
    avatar: "AK",
    skillsTeach: ["Spanish", "Public Speaking"],
    skillsLearn: ["Guitar", "UI Design"],
    badges: ["Language Guide"],
    bio: "Language coach focused on practical speaking confidence.",
    availability: "Sunday afternoons",
  },
  {
    id: "u4",
    name: "Dev Patel",
    email: "dev@example.com",
    location: "Mumbai",
    rating: 4.6,
    avatar: "DP",
    skillsTeach: ["Guitar", "Music Theory"],
    skillsLearn: ["Cooking", "React.js"],
    badges: ["Session Streak"],
    bio: "Guitar player teaching simple songs, rhythm, and music basics.",
    availability: "Friday nights",
  },
];

export const swapRequests = [
  {
    id: "r1",
    sender: "Rahul Verma",
    receiver: "Meghana Rao",
    skill: "React.js for Photography",
    status: "Pending",
    date: "2026-06-20",
  },
  {
    id: "r2",
    sender: "Aisha Khan",
    receiver: "Meghana Rao",
    skill: "UI Design for Spanish",
    status: "Accepted",
    date: "2026-06-22",
  },
  {
    id: "r3",
    sender: "Meghana Rao",
    receiver: "Dev Patel",
    skill: "React.js for Guitar",
    status: "Pending",
    date: "2026-06-25",
  },
];

export const messages = [
  { id: "m1", sender: "Rahul", text: "Can we swap React basics for portrait lighting?", time: "10:30" },
  { id: "m2", sender: "You", text: "Yes. I can help you build a small photo portfolio in React.", time: "10:32" },
  { id: "m3", sender: "Rahul", text: "Perfect, I will bring examples for lighting practice.", time: "10:34" },
];

export const resources = [
  { title: "React official tutorial", type: "Guide", level: "Beginner" },
  { title: "Photography lighting basics", type: "Video", level: "Beginner" },
  { title: "Spanish conversation prompts", type: "Practice", level: "Intermediate" },
  { title: "UI color contrast checklist", type: "Checklist", level: "All levels" },
];

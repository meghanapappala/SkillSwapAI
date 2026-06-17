import User from "../models/User.js";

export async function searchUsers(req, res) {
  const { skill = "", location = "" } = req.query;
  const filters = {};

  if (skill) {
    filters.$or = [
      { skillsTeach: { $regex: skill, $options: "i" } },
      { skillsLearn: { $regex: skill, $options: "i" } },
    ];
  }

  if (location) {
    filters.location = { $regex: location, $options: "i" };
  }

  const users = await User.find(filters).select("-password").sort({ rating: -1 });
  return res.json(users);
}

export async function updateProfile(req, res) {
  const updates = (({ name, location, skillsTeach, skillsLearn, bio, availability }) => ({
    name,
    location,
    skillsTeach,
    skillsLearn,
    bio,
    availability,
  }))(req.body);

  Object.keys(updates).forEach((key) => updates[key] === undefined && delete updates[key]);
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
  return res.json(user);
}

export async function rateUser(req, res) {
  const { rating } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { rating }, { new: true }).select("-password");
  return res.json(user);
}

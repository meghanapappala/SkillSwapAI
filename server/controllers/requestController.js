import SwapRequest from "../models/SwapRequest.js";

export async function createRequest(req, res) {
  const request = await SwapRequest.create({
    sender: req.user._id,
    receiver: req.body.receiver,
    skill: req.body.skill,
    message: req.body.message,
    date: req.body.date,
  });
  return res.status(201).json(request);
}

export async function getRequests(req, res) {
  const requests = await SwapRequest.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  })
    .populate("sender receiver", "name email location skillsTeach skillsLearn rating")
    .sort({ createdAt: -1 });
  return res.json(requests);
}

export async function updateRequestStatus(req, res) {
  const request = await SwapRequest.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true },
  ).populate("sender receiver", "name email");
  return res.json(request);
}

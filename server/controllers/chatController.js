import ChatMessage from "../models/ChatMessage.js";

export async function sendMessage(req, res) {
  const message = await ChatMessage.create({
    sender: req.user._id,
    receiver: req.body.receiver,
    message: req.body.message,
  });
  return res.status(201).json(message);
}

export async function getConversation(req, res) {
  const otherUser = req.params.userId;
  const messages = await ChatMessage.find({
    $or: [
      { sender: req.user._id, receiver: otherUser },
      { sender: otherUser, receiver: req.user._id },
    ],
  })
    .populate("sender receiver", "name")
    .sort({ createdAt: 1 });
  return res.json(messages);
}

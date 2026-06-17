function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      socket.join(userId);
    });

    socket.on("send-message", (payload) => {
      io.to(payload.receiver).emit("receive-message", payload);
    });

    socket.on("disconnect", () => {});
  });
}

export default registerSocketHandlers;

const onlineUsers = new Map();

const socketServer = (io) => {
  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      onlineUsers.set(userId, socket.id);
    });

    socket.on("disconnect", () => {
      for (let [
        userId,
        socketId
      ] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
        }
      }
    });
  });
};

export const sendNotification = (
  io,
  receiverId,
  notification
) => {
  const socketId =
    onlineUsers.get(receiverId);

  if (socketId) {
    io.to(socketId).emit(
      "newNotification",
      notification
    );
  }
};

export default socketServer;
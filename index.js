const express = require("express");
const http = require("http");
const { type } = require("os");
const app = express();
const port = 3001;
const ex_server = http.createServer(app);
const { Server } = require("socket.io");

const io = new Server(ex_server, {
  cors: {
    origin: "*",
  },
});

let allSocketUsers = [];

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("join-login-user", (user) => {
    user.socket_id = socket.id;
    if (!allSocketUsers.find((socketUser) => socketUser.id == user.id)) {
      allSocketUsers.push(user);
    }

    io.emit("socket-users-list", allSocketUsers);
  });

  socket.on("send-msg", ({ from, to, msg }) => {
    io.to(to.socket_id).emit("receive-msg", { from, msg });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

ex_server.listen(port, () => {
  console.log(`Socket.IO server listening on port http://localhost:${port}`);
});

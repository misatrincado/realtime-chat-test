const { Server } = require("socket.io");

const io = new Server(3001, {
  cors: { origin: "*" }
});

const messages = [];

io.on("connection", (socket) => {

  console.log("User connected:", socket.id);

  // enviar historial al nuevo usuario
  socket.emit("history", messages);

  socket.on("message", (msg) => {

    if (!msg || !msg.text) return;

    messages.push(msg);

    io.emit("message", msg);

  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });

});

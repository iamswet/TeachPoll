const { Server } = require("socket.io");

let currentQuestion = null;
let answers = {};
let studentsAnswered = new Set();
let studentNames = new Set();

function setupSocket(server) {
  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("join", (name) => {
      studentNames.add(name);
      socket.studentName = name;
    });

    socket.on("createQuestion", (question) => {
      if (!currentQuestion) {
        currentQuestion = question;
        answers = {};
        studentsAnswered.clear();
        io.emit("newQuestion", question);

        // 60 seconds timer
        setTimeout(() => {
          io.emit("pollResults", answers);
          currentQuestion = null;
          answers = {};
          studentsAnswered.clear();
          io.emit("questionEnded");
        }, 60000);
      }
    });

    socket.on("submitAnswer", ({ studentName, answer }) => {
      if (!currentQuestion) return;
      answers[studentName] = answer;
      studentsAnswered.add(studentName);
      io.emit("pollResults", answers);

      if (studentsAnswered.size === studentNames.size) {
        io.emit("pollResults", answers);
        currentQuestion = null;
        answers = {};
        studentsAnswered.clear();
        io.emit("questionEnded");
      }
    });

    socket.on("disconnect", () => {
      if (socket.studentName) studentNames.delete(socket.studentName);
    });
  });
}

module.exports = { setupSocket };

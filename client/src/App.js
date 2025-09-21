import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
import { setQuestion, setAnswers, clearPoll } from "./store/pollSlice";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentDashboard from "./components/StudentDashboard";

const socket = io();

function App() {
  const dispatch = useDispatch();
  const studentName = useSelector((state) => state.poll.studentName);

  useEffect(() => {
    socket.on("newQuestion", (q) => dispatch(setQuestion(q)));
    socket.on("pollResults", (a) => dispatch(setAnswers(a)));
    socket.on("questionEnded", () => dispatch(clearPoll()));
  }, [dispatch]);

  return (
    <div>
      <h1>Polling App</h1>
      {studentName === "teacher" ? (
        <TeacherDashboard socket={socket} />
      ) : (
        <StudentDashboard socket={socket} />
      )}
    </div>
  );
}

export default App;

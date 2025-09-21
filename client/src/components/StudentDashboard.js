import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setStudentName } from "../store/pollSlice";
import PollResults from "./PollResults";

function StudentDashboard({ socket }) {
  const dispatch = useDispatch();
  const [localName, setLocalName] = useState("");
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const question = useSelector((state) => state.poll.question);
  const answers = useSelector((state) => state.poll.answers);
  const studentName = useSelector((state) => state.poll.studentName);

  useEffect(() => {
    if (studentName) socket.emit("join", studentName);
  }, [studentName, socket]);

  useEffect(() => {
    if (!question) setSubmitted(false);
  }, [question]);

  const handleJoin = () => {
    if (!localName) return;
    dispatch(setStudentName(localName));
  };

  const submitAnswer = () => {
    if (!answer) return;
    socket.emit("submitAnswer", { studentName, answer });
    setSubmitted(true);
  };

  if (!studentName) {
    return (
      <div>
        <h2>Enter Your Name</h2>
        <input
          type="text"
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
        />
        <button onClick={handleJoin}>Join</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Student Dashboard</h2>
      {question ? (
        !submitted ? (
          <div>
            <h3>Question: {question}</h3>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer"
            />
            <button onClick={submitAnswer}>Submit</button>
          </div>
        ) : (
          <h3>Answer submitted! Waiting for results...</h3>
        )
      ) : (
        <h3>No active question yet...</h3>
      )}

      {Object.keys(answers).length > 0 && <PollResults answers={answers} />}
    </div>
  );
}

export default StudentDashboard;

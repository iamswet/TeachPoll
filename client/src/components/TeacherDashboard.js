import React, { useState } from "react";
import { useSelector } from "react-redux";
import PollResults from "./PollResults";

function TeacherDashboard({ socket }) {
  const [questionText, setQuestionText] = useState("");
  const question = useSelector((state) => state.poll.question);
  const answers = useSelector((state) => state.poll.answers);

  const createQuestion = () => {
    if (!questionText) return;
    socket.emit("createQuestion", questionText);
    setQuestionText("");
  };

  return (
    <div>
      <h2>Teacher Dashboard</h2>
      {!question && (
        <div>
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Enter question"
          />
          <button onClick={createQuestion}>Create Question</button>
        </div>
      )}

      {question && <h3>Current Question: {question}</h3>}

      {Object.keys(answers).length > 0 && <PollResults answers={answers} />}
    </div>
  );
}

export default TeacherDashboard;

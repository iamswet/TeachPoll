import React from "react";

function PollResults({ answers }) {
  return (
    <div>
      <h3>Live Poll Results:</h3>
      <ul>
        {Object.entries(answers).map(([student, ans]) => (
          <li key={student}>
            <strong>{student}</strong>: {ans}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PollResults;

import React, { useState } from "react";

function FeedbackApp() {
  const [good, setGood] = useState(0);
  const [avg, setAvg] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div>
      <h2>📝 Feedback Collector</h2>
      <button onClick={() => setGood(good + 1)}>Good</button>
      <button onClick={() => setAvg(avg + 1)}>Average</button>
      <button onClick={() => setBad(bad + 1)}>Bad</button>
      <p>Good: {good} | Average: {avg} | Bad: {bad}</p>
    </div>
  );
}
export default FeedbackApp;

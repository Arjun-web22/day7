import React, { useState } from "react";

function TextboxUpdater() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>⌨️ Textbox Updater</h2>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: {text}</p>
    </div>
  );
}
export default TextboxUpdater;

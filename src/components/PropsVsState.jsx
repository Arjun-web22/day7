import React, { useState } from "react";

function PropsVsState({ title }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>📦 Props vs State</h2>
      <h3>Prop from Parent: {title}</h3>
      <p>Local State Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>
    </div>
  );
}
export default PropsVsState;

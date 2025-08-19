import React, { useState } from "react";

function FormDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h2>📨 Form Demo</h2>
      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <p>Name: {name} | Email: {email}</p>
    </div>
  );
}
export default FormDemo;

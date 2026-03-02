import { useState } from "react";
import React from "react";

function App() {
  const [items, setItems] = useState(["task 1", "abc task"]); // Try ["Task 1", "Task 2"]

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Inbox</h1>

      <ul>
        {items.length === 0 ? (
          <p>No messages found</p>
        ) : (
          items.map((item, index) => (
            <li key={index} className="py-1">
              {item}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
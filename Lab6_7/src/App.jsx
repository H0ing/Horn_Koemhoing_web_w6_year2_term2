import React, { useState, useEffect } from "react";

function App() {
  const [list, setList] = useState(() => {
    const stored = localStorage.getItem("myList");
    return stored ? JSON.parse(stored) : [];
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Persist to localStorage whenever list changes
  useEffect(() => {
    localStorage.setItem("myList", JSON.stringify(list));
  }, [list]);

  // Filtered list based on search term
  const filteredList = list.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {filteredList.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App
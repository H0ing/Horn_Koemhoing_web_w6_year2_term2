import React, { useState } from "react";

const TaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Task: Call onAdd with an object { id: Date.now(), text: inputValue }
    onAdd({ id: Date.now(), Text:inputValue.trim()});
    // Task: Clear the input after adding
    setInputValue("");
    // Task: Save the list to the localstorage
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="border p-2 rounded w-full"
        placeholder="Enter task..."
      />
      <button className="bg-blue-500 text-white px-4 rounded">Add</button>
    </form>
  );
};

function App() {
  const [list, setList] = useState([]);

  function onAdd(item) {
    setList((preList) => [...preList, item]);
    localStorage.setItem("todo_data", JSON.stringify(list));
  }

  return (
    <>
      <TaskForm onAdd={onAdd} />
      <ul>
        List : 
        {list.map((val, index) => <li>Date: {val.id} Text: {val.Text}</li>)}
      </ul>
    </>
  );
}

export default App;

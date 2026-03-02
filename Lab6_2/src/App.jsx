import React from 'react'


const AlertBox = ({ type, message }) => {
  const alertStyles = {
    error: "bg-red-100 text-red-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className={`p-4 rounded-lg ${alertStyles[type] || ""}`}>
      {message}
    </div>
  );
};

const App = () => {
  return (
    <>
      <AlertBox type="error" message="Case 1: Error" />
      <AlertBox type="success" message="Case 1: Success" />
      <AlertBox type="warning" message="Case 1: yellow" />
    </>
    
  )
}

export default App
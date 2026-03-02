import React from 'react'

const SmartImage = ({ src }) => {
  // Task: If src is null/empty, show a gray placeholder div with "No Image".
  // If src exists, render the <img> with Tailwind 'object-cover'.
return !src?(<div className="w-full h-40 bg-gray-200">No Image</div>):
  (<img src={src} className='object-cover w-full h-40'/>);

}


const App = () => {
  return (
    <div>
      <SmartImage />
      <SmartImage src={"https://i.pinimg.com/736x/31/b0/d4/31b0d4d176a5548b7111210d466a97f5.jpg"}/>
    </div>
    
  )
}

export default App
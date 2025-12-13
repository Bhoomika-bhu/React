import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Toggel from './components/Toggel'
import ""
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      
      <div>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={() => setCount((count) => count * 10)}>
          count is {count}
        </button>
        <button onClick={() => setCount((count) => count - 10)}>
          count is {count}
        </button>
        <Toggel />
        </div>
        </>
  );
}
    
  export default App
     

      
     
        
  



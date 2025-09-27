import { useState } from "react"
import Main from "./mainRouter"
import {BrowserRouter as Router} from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)
  return (
    <Router>
      <Main/>
    </Router>   
  )
}

export default App

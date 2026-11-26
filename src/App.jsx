import { useState } from "react";

import PokemonApplication from "./Components/PokemonApplication";
import "./App.css";



function App() {
  const [show, setShow] = useState(false);
  
  if (show === false) {
    return (
      <div className="rubrik">
        <button onClick={() => setShow(true)}>Start Pokemon App</button>
      </div>
      
    )
  };
  
  return (
    <div>
      <PokemonApplication />
    </div>
  )
 
  }

export default App;
import { useState } from "react";
import FacialExpression from "./components/FacialExpression";
import MoodSong from "./components/MoodSong";

function App(){
  const [Songs,setSongs] = useState([])
  return(
    <>
      <FacialExpression setSongs={setSongs}/>
      <MoodSong Songs = {Songs}/>
    </>
  )
}

export default App
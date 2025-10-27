import { useState } from "react";
import FacialExpression from "./components/FacialExpression";
import "./App.css";
import MoodSongs from "./components/MoodSongs";

const App = () => {
  const [Songs, setSongs] = useState([]);
  const [mood, setMood] = useState(null);


  return (
    <>
      <FacialExpression setMood={setMood} setSongs={setSongs} />
      <MoodSongs mood={mood} Songs={Songs} />
    </>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Puzzle1 from "./pages/Puzzle1";
import Puzzle2 from "./pages/Puzzle2";
import Puzzle3 from "./pages/Puzzle3";
import Puzzle4 from "./pages/Puzzle4";
import Success from "./pages/Success";
import GameOver from "./pages/GameOver";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/puzzle1" element={<Puzzle1 />} />
        <Route path="/puzzle2" element={<Puzzle2 />} />
        <Route path="/puzzle3" element={<Puzzle3 />} />
        <Route path="/puzzle4" element={<Puzzle4 />} />
        <Route path="/success" element={<Success />} />
        <Route path="/gameover" element={<GameOver />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
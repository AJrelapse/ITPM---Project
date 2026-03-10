import React from "react";
import "./styles/App.css";
import "./styles/pages.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import Route

import Home from "./pages/Home";
import Tomato from "./pages/tomato";
import Potato from "./pages/potato";
import Pepper from "./pages/pepper";
import TomatoResult from "./pages/TomatoresultPage";
import PotatoResult from "./pages/PotatoresultPage";
import PepperResult from "./pages/PepperresultPage";
import YieldPredict from "./pages/yieldPredictPage";
import YieldResult from "./pages/yieldResultPage";
import MapPage from "./pages/mapPage";
import Login from "./pages/login";
import Signup from "./pages/signup";
import TomatoLiveCamera from "./components/TomatoLiveCamera";
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {" "}<Route path="/" element={<Home />} />{" "}
          <Route path="/tomato" element={<Tomato />} /> 
          <Route path="/potato" element={<Potato />} />
          <Route path="/pepper" element={<Pepper />} />
          <Route path="/tomatoresultPage" element={<TomatoResult />} />
          <Route path="/potatoresultPage" element={<PotatoResult />} />
          <Route path="/pepperresultPage" element={<PepperResult />} />
          <Route path="/YieldPage" element={<YieldPredict />} />
          <Route path="/Yieldresult" element={<YieldResult />} />
          <Route path="/MapPage" element={<MapPage />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/live-tomato" element={<TomatoLiveCamera />} />
        </Routes>
      </Router>


    </div>
  );
}

export default App;

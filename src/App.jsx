import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Speakers from "./pages/Speakers";
import Headphones from "./pages/Headphones";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/speakers" element={<Speakers />} />
        <Route path="/headphones" element={<Headphones />} />
      </Routes>
    </div>
  );
};

export default App;

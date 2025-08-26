import React from "react";
import "./App.css";
import "./index.css"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Chatbot from "./pages/Chatbot";
import Jaljala from "./pages/Jaljala";

const App = () => {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/3740e50a40194444867d4faf0e2011d0" element={<Chatbot />} />
        <Route path="/" element={<Jaljala />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

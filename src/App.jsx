import React from "react";
import "./App.css";
import Home from "./component/Home";
import Nave from "./component/Nave";
import Footer from "./component/Footer";

function App() {
  return (
    <>
      <div>
        <Nave />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;

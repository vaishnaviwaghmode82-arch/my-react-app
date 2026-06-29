import React from "react";
import Recipes from "./Components/Recipes";
import ToDos from "./Components/ToDos";
import "./App.css";

function App() {
  return (
    <div>
      <Recipes />
      <ToDos/>
    </div>
  );
}

export default App;
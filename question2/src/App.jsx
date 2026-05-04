import React from "react";
import ThemeContext from "./ThemeContext";
import Child from "./Child";

function App() {
  const theme = "dark"; // value to pass

  return (
    <ThemeContext.Provider value={theme}>
      <div>
        <h1>Context API</h1>
        <Child />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
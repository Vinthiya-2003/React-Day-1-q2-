import React from "react";
import Greeting from "./components/Greeting";

function App() {
  return (
    <div>
      {/* Pass props: name and background color */}
      <Greeting name="Vindhiya" bgColor="teal" />
      <Greeting name="Python " bgColor="purple" />
    </div>
  );
}

export default App;

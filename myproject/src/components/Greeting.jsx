import React from "react";

// Greeting component
function Greeting({ name, bgColor }) {
  // Inline style object
  const style = {
    backgroundColor: bgColor,
    padding: "20px",
    textAlign: "center",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "24px",
    fontFamily: "Arial, sans-serif"
  };

  return <div style={style}>Hello, {name}!</div>;
}

export default Greeting;

import React, { useState, useEffect } from "react";

const Caja = () => {
  const [color, setColor] = useState("gray");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        setColor("red");
        console.log("Space → rojo");
      } else if (e.code === "Escape") {
        setColor("gray");
        console.log("Escape → gris");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      style={{
        width: 150,
        height: 150,
        backgroundColor: color,
        border: "2px solid #222",
        transition: "background-color 150ms ease",
        cursor: "pointer",
      }}
      onMouseEnter={() => { setColor("blue"); console.log("hover → azul"); }}
      onMouseLeave={() => { setColor("gray"); console.log("leave → gris"); }}
      onClick={() => { setColor("green"); console.log("click → verde"); }}
    />
  );
};

export default Caja;

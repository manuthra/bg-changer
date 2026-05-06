import React from "react"
import { useState } from "react"
import NeonBox from "./components/NeonBox"
import colorButton from "./components/ColorButton"



function App() {
   const [color,setColor] = useState("black")

  return (
    <div className="d-flex justify-content-center align-items-center" style={{height:'100vh',background: color}}>

    <NeonBox setColor={setColor} />
    </div>
  )
}

export default App

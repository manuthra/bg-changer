
import React from "react";
import ColorButton from "./ColorButton";

function NeonBox({ setColor }) {

    const colors = [
        {name:"RED", value:"#990f39"},
        {name:"BLUE", value:"#0524af"},
        {name:"GREEN", value:"#409a14"},
        {name:"PURPLE", value:"#5b0b61"},
        {name:"BROWN", value:"#4e1e2a"},
        {name:"BLACK", value:"#130f10"},
    ]
    return(
        <div className="text-center p-5" style={{borderRadius: "20px",border :"2px solid white",boxShadow: "0 0 20px white, 0 0 40px white"}}>

        <h1 style={{color: "white"}}>
            BACKGROUND COLOR CHANGER
        </h1>

        <div className="mt-4">
           {colors.map((c,index) => (
               <ColorButton key={index} color={c} setColor={setColor} />
           ))}
        </div>
        </div>
    )
}
  export default NeonBox
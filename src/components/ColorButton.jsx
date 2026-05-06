import React from 'react'

function ColorButton({ color, setColor }) {

    const btnStyle = { borderRadius: "10px", border: "1px solid white", boxShadow: `0 0 10px ${color.value}, 0 0 20px ${color.value}`, background: color.value, color: "white", margin: "5px", padding: "10px 20px", cursor: "pointer" }
    return (
        <button className="btn" style={btnStyle} onClick={() => setColor(color.value)}>
            {color.name}

        </button>

    )
}

export default ColorButton





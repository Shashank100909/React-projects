import { useState } from "react"

function BgColour() {

  const [color,setColor] = useState("white")

  return (
    <div>
      <div className="completeDiv"
      style={{backgroundColor: color, color:"black",display:"flex", justifyContent:"center", alignItems:"center"}}>
        Click buttons below to change colour
        </div>
        <button className="Red"
        onClick={() => setColor("red")}>Red</button>
        <button className="Green"
         onClick={() => setColor("Green")}>Green</button>
        <button className="Blue"
         onClick={() => setColor("Blue")}>Blue</button>
        <button className="Black"
         onClick={() => setColor("Black")}>Black</button>
    </div>
  )
}

export default BgColour
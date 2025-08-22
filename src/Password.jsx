import { useState } from "react"
function PasswordGenerator() {

   const [character , setCharacter] = useState(false)
   const [numericals, setNumericals] = useState(false)
   const [length, setLength] = useState(6)
   let numbers = "1234567890"
   let special = "!@W#$%&"
   let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
   if (character == true){
    str += numbers
   }
   if (numericals == true){
    str += special
   }
   let password=""
    for (let i=0;i<length;i++){
   let char= Math.floor(Math.random()*str.length)
    password += str.charAt(char)

  }
  console.log("passwowrd :", password)
    const handleCopy = () => {
    navigator.clipboard.writeText(password)
  }
   return (
  <div>
    <h1>Password Generator </h1>
    <div>
        <input 
        type="text" 
        value={password}
        readOnly
        />
        <button onClick={handleCopy}>copy</button>
    </div>
    <div>
        <input
        type="range" 
        max={18}
        min={6}
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        />
        letters : {length}
        <input 
        type="checkbox"
        onChange={(e) => setCharacter(e.target.checked)}
        />
        Numbers
        <input 
        type="checkbox"
        onChange={(e) => setNumericals(e.target.checked)}
        />
        Special character
    </div>
  </div>
  
   )
}



export default PasswordGenerator
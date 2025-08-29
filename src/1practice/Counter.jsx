import { useState } from 'react'
// import './App.css'
function Counter() {
  let [counter, setCounter] = useState(0)

const addCounter =  () => {
 counter>=20 ? counter = 20 : setCounter(counter+1)
}
const subCounter =  () => {
  counter<=0 ? counter = 0 : setCounter(counter-1)
}

return (
  <>
   <h1>1st React project</h1>
     <p>Counter : {counter}</p>
     <button
     onClick={addCounter}>Add counter : {counter}</button>
     <button
     onClick={subCounter}>Sub counter : {counter}</button>
    </>
)
}

export default Counter
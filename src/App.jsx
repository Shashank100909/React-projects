import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar'
import BgColour from "./bgcolor"
import PasswordGenerator from "./Password"
import Props from "./props"
import Weather from "./Weather"
import Counter from './Counter'

function App() {
  return (
    
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/counter" element={<Counter/>} />
        <Route path="/bgcolor" element={<BgColour />} />
        <Route path="/password" element={<PasswordGenerator />} />
        <Route path="/props" element={<Props anyText="Hello from Props!" />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="*" element={<div>Welcome! Select a page from the navbar.</div>} />
      </Routes>
    </BrowserRouter>
  )
}
export default App
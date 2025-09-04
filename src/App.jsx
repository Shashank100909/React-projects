import { BrowserRouter, Routes, Route } from "react-router-dom"
// import Navbar from './components/Navbar' 
import BgColour from "./1practice/bgcolor.jsx"
import PasswordGenerator from "./1practice/Password.jsx"
import Props from "./1practice/Props.jsx"
import Weather from "./1practice/Weather.jsx"
import Counter from './1practice/Counter.jsx'
import Login from "./login"
import Shopping from "./pages/shoppingPage.jsx"
import Cart from "./pages/cartPage.jsx"
import Register from "./pages/register.jsx"
import "./App"

function App() {
  return (
    
    <BrowserRouter>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/counter" element={<Counter/>} />
        <Route path="/bgcolor" element={<BgColour />} />
        <Route path="/password" element={<PasswordGenerator />} />
        <Route path="/props" element={<Props anyText="Hello from Props!" />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/shopping-page" element={<Shopping/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/register" element={<Register/>}></Route>
        {/* <Route path="*" element={<div>Welcome! Select a page from the navbar.</div>} /> */}
      </Routes>
    </BrowserRouter>
  )
}
export default App
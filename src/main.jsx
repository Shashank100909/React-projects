import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Props from './props.jsx'
import App from './App.jsx'
// import Navbar from './components/Navbar.jsx'
// import BgColour from './bgcolor.jsx'
// import PasswordGenerator from './Password'
// import CurrencyInput from './components/CurrencyConvertor.jsx'
// import Weather from './Weather.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Props/>  */}
    {/* <PasswordGenerator/> */}
     <App/>
     {/* <Navbar/> */}
     {/* <CurrencyInput/> */}
      {/* <BgColour/> */}
  </StrictMode>
)

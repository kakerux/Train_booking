import { createRoot } from 'react-dom/client'
import './index.css'
import FormHandling from './FormHandling'
import { BrowserRouter } from "react-router-dom"
import Routing from './Routing'

// import Tailwind from './Tailwind.jsx'
// import Hook from './Hook.jsx'
// import App from './App.jsx'
// import App from './Props.jsx'
// import Card from './Card'.



createRoot(document.getElementById('root')).render(
  
    // <App />
    // <Card/>
    // <Tailwind/>
    // <Hook></Hook>
    <>
    <BrowserRouter>
    {/* <FormHandling/> */}
    
    <Routing/>

    </BrowserRouter>
    </>
 
)

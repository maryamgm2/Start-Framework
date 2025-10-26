import Home from './components/Home/Home'
import About from './components/About/About'
import Portofolio from "././components/Portofolio/Portofolio.jsx"
import { createBrowserRouter, RouterProvider } from "react-router"
import Contact from './components/Contact/Contact.jsx'
function App() {
  const router = createBrowserRouter([
    {
      index: "/home", element: <Home />
    }
    ,
    {
      path: "/home", element: <Home />
    }
    ,
    {
      path: "/about", element: <About />
    }
    ,
    {
      path:"/portofolio" , element:<Portofolio/>
    }
    ,
    {
      path:"/contact" , element:<Contact/>
    }
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

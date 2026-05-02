import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from "react-router"; "react-router-dom"

import Roots from './Components/Roots/Roots';
import Home from './Components/Hoder/Home/Home';
import Service from './Components/Hoder/Service/Service';
import About from './Components/Hoder/About/About';
import Apporment from './Components/Apporment/Apporment';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "service",
        Component: Service,
      },
      {
        path: "about",
        Component: About,
      },
      {
  
        path: "appointment", 
        Component: Apporment,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
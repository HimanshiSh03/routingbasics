import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider, createBrowserRouter} from 'react-router-dom'
import Hero from './components/Hero'
import Blog from './components/Blog.jsx'
import Team from './components/Team.jsx'
import About from './components/About.jsx'
import Feature from './components/Feature.jsx'

const router=createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "",
        element: <Hero/>
      },
      {
        path: "blog",
        element:<Blog/>
      },
       {
        path: "team",
        element:<Team/>
      },
      {
        path: "about",
        element:<About/>
      },
      {
        path: "feature",
        element:<Feature/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

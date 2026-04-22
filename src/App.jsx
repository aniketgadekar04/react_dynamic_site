import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Country from './pages/Country'
import AppLyout from './components/Lyout/AppLyout'
import ErrorPage from './pages/ErrorPage'

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLyout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path:'/',
        element: <Home />
      }, {
        path: 'about',
        element: <About />
      }, {
        path: 'contact',
        element: <Contact />
      }, {
        path: 'country',
        element: <Country />
      }
    ]
  },

])
function App() {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
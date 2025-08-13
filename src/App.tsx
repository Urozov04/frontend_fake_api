import React from 'react'
import { useRoutes } from 'react-router-dom'
import Header from "./components/header"
import Footer from './components/footer'
import Home from './pages/home'
import About from './pages/about'

const App = () => {
  return (
    <div>
      <Header/>
      {
        useRoutes([
          {path: "/", element: <Home/>},
          {path: "/about", element: <About/>}
        ])
      }
      <Footer/>
    </div>
  )
}

export default React.memo(App)
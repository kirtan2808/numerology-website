import { useState } from 'react';
import "../src/style/global.css";
import ScrollToTop from "./Components/ScrollToTop";
import Navbar from './Components/navbar';
import Home from './pages/Home';
import Footer from './Components/footer';
import LifePath from './pages/lifepath';
import Destiny from './pages/Destiny';
import Soul_urge from './pages/Soul_urge';
import Mulank from './pages/Mulank';
import AboutUs from './Components/About/AboutUs';
import ContectUs from './Components/Contect/ContectUs';
import Services from './Components/services_numerology/services';


import { createBrowserRouter, RouterProvider } from 'react-router-dom';


function App() {
  // const [count, setCount] = useState(0)
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <Home />
          <Footer />
        </>
      ),
    },
    {
      path: "/lifepath",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <LifePath />
          <Footer />
        </>
      ),
    },
    {
      path: "/Destiny",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <Destiny />
          <Footer />
        </>
      ),
    },
    {
      path: "/Soul_urge",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <Soul_urge/>
          <Footer />
        </>
      ),
    },
      {
      path: "/Mulank",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <Mulank/>
          <Footer />
        </>
      ),
    },
    {
      path: "/AboutUs",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <AboutUs />
          <Footer />
        </>
      ),
    },
    {
      path: "/ContectUs",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <ContectUs />
          <Footer />
        </>
      ),
    },
    {
      path: "/Services",
      element: (
        <>
          <ScrollToTop />
          <Navbar />
          <Services />
          <Footer />
        </>
      ),
    },
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

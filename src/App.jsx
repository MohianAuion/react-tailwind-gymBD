
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOptions from './components/PricingOptions/PricingOptions'
import GymCarousel from './components/GymCarousel/GymCarousel'
import Accordion from './components/Accordion/Accordion'
import Footer from './components/Footer/Footer'



const pricingPromise=fetch('pricingData.json').then(res=>res.json());

function App() {


  return (
    <>
      
   <header>
       <NavBar></NavBar>
         {/* <DaisyNav></DaisyNav> */}


   </header>

   <main>
    
    {/* carousel section */}

    <GymCarousel></GymCarousel>


    {/* card section */}
    <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
    </Suspense>

    {/* accordion section */}

    <Accordion></Accordion>
   </main>

   <footer>
    <Footer></Footer>
   </footer>
    </>
  )
}

export default App

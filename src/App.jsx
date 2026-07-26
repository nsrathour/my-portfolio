import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Background from "./components/Background";
import ParticleBackground from "./components/ParticleBackground";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App(){


  return (

    <>

      {/* Animated particle network */}
      <ParticleBackground />


      {/* Gradient floating background */}
      <Background />


      {/* Navigation */}
      <Navbar />


      {/* Main Hero */}
      <Hero />

      <About/>

      <Projects/>

      <Skills/>

      <Timeline/>

      <Contact/>

      <Footer/>


    </>

  )

}


export default App;
import Home from './Components/Home';
import About from './Components/About';
import Project from './Components/Project';
import Contact from './Components/Contact';
import Footer from './Footer';
import Navbar from './Components/Navbar';


function App() {
  const appStyles = {
    backgroundColor: "#ffdbda",
    scrollBehavior: "smooth" as const, 
  };

  return (
    <div style={appStyles}>
      <Navbar /> 

      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="project">
        <Project />
      </section>

      <section id="contact">
        <Contact />
      </section>
      
      <Footer />
    </div>
  );
}

export default App;
  
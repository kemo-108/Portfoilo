import Home from "./component/home/Home";
import About from "./component/about/About";
import Contact from "./component/contact/Contact";
import Navbar from "./component/nav/Nav";
import Skills from "./component/skills/Skills";
import Projects from "./component/project/Project";
import Footer from "./component/footer/Footer";
import Services from "./component/services/Services";

function App() {
  return (
    <>
      <Home />
      <Navbar />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import Projects from "./components/projects";
import Home from "./components/home"
import About from "./components/about";
import Contact from "./components/contact";
import Services from "./components/services";
import NotFound from "./components/NotFound";
import Nav from "./components/nav"
import Footer from "./components/footer"

const Main = () => {
  return (
    <div className="bg-indigo-600 min-h-screen">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <div>
        <Footer/>
    </div>
    </div>
  )
}


export default Main;
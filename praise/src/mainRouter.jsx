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
    <div className="flex flex-col min-h-screen">
      <Nav />
      <div className="flex-grow bg-indigo-600">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  )
}


export default Main;
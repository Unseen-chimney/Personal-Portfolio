import { Routes, Route } from "react-router-dom";
import Projects from "./components/projects";
import Home from "./components/home"
import About from "./components/about";
import Contact from "./components/contact";
import Services from "./components/services";
import NotFound from "./components/NotFound";
import Nav from "./components/nav"
import Footer from "./components/footer"
import Signin from "./components/auth/signin";
import Signup from "./components/auth/Signup";

// Project CRUD Components
import ListProject from "./components/project/ListProject";
import AddProject from "./components/project/AddProject";
import EditProject from "./components/project/EditProject";

// Service CRUD Components
import ListService from "./components/service/ListService";
import AddService from "./components/service/AddService";
import EditService from "./components/service/EditService";

// Contact CRUD Components
import ListContact from "./components/contact/ListContact";
import AddContact from "./components/contact/AddContact";
import EditContact from "./components/contact/EditContact";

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

          {/* Project Routes */}
          <Route path="/projects/list" element={<ListProject />} />
          <Route path="/projects/add" element={<AddProject />} />
          <Route path="/projects/edit/:id" element={<EditProject />} />

          {/* Service Routes */}
          <Route path="/services/list" element={<ListService />} />
          <Route path="/services/add" element={<AddService />} />
          <Route path="/services/edit/:id" element={<EditService />} />

          {/* Contact Routes */}
          <Route path="/contacts/list" element={<ListContact />} />
          <Route path="/contacts/add" element={<AddContact />} />
          <Route path="/contacts/edit/:id" element={<EditContact />} />

          {/* Auth Routes */}
          <Route path="/users/signin" element={<Signin />} />
          <Route path="/users/signup" element={<Signup />} />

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
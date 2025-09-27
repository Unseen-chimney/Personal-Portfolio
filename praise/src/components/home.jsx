import Footer from "./footer";
import Nav from "./nav"
import { Link } from "react-router-dom"

function Home () {
  return (
    <div className="bg-indigo-600 min-h-screen flex flex-col">

      {/* Hero / Home Content */}
      <section className="flex flex-col items-center justify-center text-center flex-1 px-6 py-16 text-white">
        {/* Welcome */}
        <h1 className="text-5xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p className="text-lg text-slate-200 mb-6">
          Hi, I’m <span className="font-semibold">Praise Ayoola</span>, a Software (AI) Engineer
          studying Software Engineering Technology at Centennial College.
        </p>

        {/* Mission Statement */}
        <p className="max-w-2xl text-slate-300 mb-10 leading-relaxed">
          My mission is to create impactful, user-friendly, and innovative solutions 
          that merge design and technology to solve real-world problems.
        </p>

        {/* Buttons to Other Pages */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/about"
            className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-indigo-800 hover:text-white transition"
          >
            About Me
          </Link>
          <Link
            to="/projects"
            className="bg-indigo-900 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-indigo-700 transition"
          >
            View Projects
          </Link>
        </div>
      </section>
    </div>
  )
}


export default Home;
import Nav from "./nav"
import Hero from "./hero"
import { Projects } from "./projects"
import { Services } from "./services"
import { Footer } from "./footer"

const main = () => {
  return (
   <div className='bg-indigo-600'>
      <Nav/>
      <Hero/>
      <Projects/>
      <Services/>
      <Footer/>
   </div>
  )
}

export default main
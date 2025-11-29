import { Link, useLocation } from 'react-router-dom';
import { CgNametag } from "react-icons/cg";
import { AiOutlineClose } from "react-icons/ai";
import { HiMenuAlt1 } from "react-icons/hi";
import { useState } from "react";

import { isAuthenticated, getUsername, clearJWT } from './auth/auth-helper';


function Nav() {

  const location = useLocation();

  const signoutClick = () => {
    clearJWT();
  }


  const [toggle, setToggle] = useState(false);

  function openMenu() {
    setToggle(true);
  }

  function closeMenu() {
    setToggle(false);
  }

  return (
    <>
      <div className="flex items-center justify-between bg-indigo-600 p-10 lg:flex-row ">
        <div>
          <a href="#" className=" text-white font-mono text-3xl tracking-wider flex items-center"><CgNametag />Praise Ayoola</a>
        </div>
        <div className="space-x-4">
          <div className="hidden lg:flex space-x-2">
            <Link to="/" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Home</Link>
            <Link to="/about" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">About Me</Link>
            <Link to="/projects" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Projects</Link>
            <Link to="/services" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Services</Link>
            <Link to="/contact" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Contact</Link>
            {isAuthenticated() && (
              <>
                <Link to="/projects/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Projects</Link>
                <Link to="/services/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Services</Link>
                <Link to="/contacts/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Contacts</Link>
              </>
            )}
            {!isAuthenticated() &&
              <Link to="/users/signin" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">
                Sign In
              </Link>}
            {isAuthenticated() &&
              <Link to="/" onClick={signoutClick} className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">
                Sign Out ({getUsername()})
              </Link>}
          </div>
          <div className="ssm:block lg:hidden">
            {toggle ? (
              <AiOutlineClose onClick={closeMenu} size={30} className="text-white cursor-pointer" />
            ) : (<HiMenuAlt1 onClick={openMenu} size={30} className="text-white" />)}

          </div>
        </div>
      </div>

      <div>
        {toggle ? (
          <div className="flex justify-between ml-10 bg-indigo-600">
            <ul>
              <li> <Link to="/" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Home</Link> </li>
              <li> <Link to="/about" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">About Me</Link></li>
              <li> <Link to="/projects" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Projects</Link></li>
              <li> <Link to="/services" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Services</Link></li>
              <li> <Link to="/contact" className=" text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Contact</Link></li>
              {isAuthenticated() && (
                <>
                  <li><Link to="/projects/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Projects</Link></li>
                  <li><Link to="/services/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Services</Link></li>
                  <li><Link to="/contacts/list" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">Manage Contacts</Link></li>
                </>
              )}
              <li>{!isAuthenticated() &&
                <Link to="/users/signin" className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">
                  Sign In
                </Link>}
                {isAuthenticated() &&
                  <Link to="/" onClick={signoutClick} className="text-white hover:bg-indigo-800 rounded-full px-5 py-2 text-xl">
                    Sign Out ({getUsername()})
                  </Link>}</li>
            </ul>
          </div>
        ) : (
          <div> </div>
        )}

      </div>
    </>
  )
}

export default Nav;
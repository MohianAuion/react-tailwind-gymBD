import React, { useState } from "react";
import Link from "./Link/Link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "nav-001", label: "Home", path: "/" },
  { id: "nav-003", label: "Profile", path: "/profile" },
  { id: "nav-004", label: "Settings", path: "/settings" }
  
];
const NavBar = () => {
  const links = navLinks.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));

  const [clicked, SetClicked] = useState(false);
  return (
    <header className="my-5 border-b-1 pb-3 border-b-gray-200">
      <nav className="flex items-center justify-between mx-7 ">
        <span
          className="flex items-center relative gap-12"
          onClick={() => SetClicked(!clicked)}
        >
          {clicked ? (
            <X className="md:hidden"></X>
          ) : (
            <Menu className="md:hidden"></Menu>
          )}

          <ul className={`md:hidden absolute top-12 z-50  bg-blue-700 hover:bg-blue-900 text-white p-3 rounded-2xl 
          ${clicked ? "block" : "hidden"}`}
          >
            {links}
          </ul>

          <button className="btn border-0 text-[24px]">GymBD</button>
        </span>
        <ul className="md:flex hidden">{links}</ul>
        <button className="btn bg-blue-700 text-white">Sign in</button>
      </nav>
    </header>
  );
};

export default NavBar;

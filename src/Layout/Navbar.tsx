import { Link } from "react-router";
import Button1 from "../components/Button1";

const navLinks = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "About Us",
    link: "/about",
  },
  {
    name: "Services",
    link: "/services",
  },
  {
    name: "Case Studies",
    link: "/case-studies",
  },
];

const Navbar = () => {
  return (
    <nav className="bg-white shadow-s flex items-center justify-between px-10 py-5">
      <Link to={"/"} className="logo flex items-center gap-3">
        <img
          src="/12.png"
          className=""
          width={"50px"}
          height={"50px"}
          alt="hook"
        />
        <span className="text-3xl">Recrutte</span>
      </Link>
      <ul className="navs flex items-center gap-10">
        {navLinks.map((link, index) => (
          <li className="text-lg font-medium" key={index}>
            <Link className="hover:text-africa-violet" to={link.link}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="btn">
        <Button1
          label="Contact"
          className="btn1 bg-africa-violet px-10 py-3 rounded-full text-white font-medium hover:bg-africa-violet/80 transition-all duration-300 ease-in-out"
          src="/contact"
        />
      </div>
    </nav>
  );
};

export default Navbar;

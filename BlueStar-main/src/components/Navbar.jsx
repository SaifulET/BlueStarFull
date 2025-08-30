import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import layer1 from "../assets/Layer_1.png";
import ConnectButtonWithModal from "./ConnectButton";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    {
      name: "Services",
      path: "#",
      submenu: [
        { name: "Commercial & Mixed Use", path: "/service/com" },
        { name: "Residential Development", path: "/service/res" },
        { name: "Custom Homes", path: "/service/cus" },
      ],
    },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="absolute w-full top-0 bg-black/80 text-white flex justify-between items-center px-[141px] h-[120px] font-sans z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img src={layer1} alt="logo" width={219} height={41} />
      </div>

      {/* Desktop Nav Items */}
      <ul className="hidden md:flex items-center gap-[64px]">
        {navItems.map((item) => {
          const isActive =
            item.submenu
              ? item.submenu.some((sub) => location.pathname.startsWith(sub.path))
              : location.pathname === item.path;

          return (
            <li key={item.name} className="relative group">
              <Link
                to={item.path}
                className="flex items-center justify-center relative py-[20px] px-[10px] text-white font-medium text-base"
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#1890FF] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                ></span>
                {item.submenu && <span className="ml-2 text-xs"><ChevronDown /></span>}
              </Link>

              {item.submenu && (
                <div className="hidden group-hover:flex absolute top-full left-0 flex-col bg-black min-w-[240px] shadow-lg z-10">
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      className={`block py-3 px-4 text-white hover:bg-gray-700 transition ${
                        location.pathname === sub.path ? "bg-gray-800 font-semibold" : ""
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          );
        })}
        <li>
          <ConnectButtonWithModal />
        </li>
      </ul>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <svg
          className="w-6 h-6 text-white cursor-pointer"
          fill="currentColor"
          viewBox="0 0 24 24"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <path d="M6 18L18 6M6 6l12 12" /> // X icon
          ) : (
            <path d="M3 6h18M3 12h18M3 18h18" /> // Hamburger
          )}
        </svg>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-[120px] right-0 w-full bg-black flex flex-col gap-2 p-4 md:hidden z-40">
          {navItems.map((item) => (
            <div key={item.name} className="flex flex-col">
              <Link
                to={item.path}
                className="text-white py-2 px-4 hover:bg-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
              {item.submenu &&
                item.submenu.map((sub) => (
                  <Link
                    key={sub.name}
                    to={sub.path}
                    className="text-white py-2 px-6 hover:bg-gray-700"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {sub.name}
                  </Link>
                ))}
            </div>
          ))}
          <ConnectButtonWithModal />
        </div>
      )}
    </nav>
  );
};

export default Navbar;

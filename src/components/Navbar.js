"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiButterflyLight } from "react-icons/pi";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Tours", href: "/Tours" },
    { name: "About Us", href: "/About-Us" },
    { name: "Contact Us", href: "/Contact-Us" },
    { name: "Services", href: "/Services" },
  ];

  return (
    <div className="bg-[#DAEBE8] shadow-md">
      <div className="navbar max-w-7xl mx-auto">
        {/* Navbar Start */}
        <div className="navbar-start">
          <Link href="/" className="flex items-center gap-2">
            <PiButterflyLight size={50} className="text-[#137257]" />
            <p className="font-bold leading-tight">
              Travelio <br />
              <span className="text-sm font-medium">Tour Operator</span>
            </p>
          </Link>
        </div>

        {/* Navbar Center (Desktop) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 transition ${
                    pathname === link.href
                      ? "text-[#137257] font-semibold border-b-2 border-[#137257]"
                      : "text-gray-700"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end">
          <a className="btn bg-[#137257] text-white hidden lg:flex">Book Now</a>

          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[100] right-0 mt-3 w-52 p-2 shadow"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`px-3 py-2 transition ${
                      pathname === link.href
                        ? "text-[#137257] font-semibold"
                        : "text-gray-700 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

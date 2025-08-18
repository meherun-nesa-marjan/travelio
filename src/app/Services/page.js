"use client";
import Image from "next/image";
import Link from "next/link";
import { PiFilmScriptLight } from "react-icons/pi";

export default function Services() {
  const servicesList = [
    "Permissions",
    "Camera Rental: ARRI, RED and other professional filmmaking cameras",
    "Location Management",
    "Accommodation",
    "Transportation",
    "Food",
    "Logistics Support: Track, Steady Cam, Crane, Drone & other equipment",
    "Production Manager & Support",
    "Professional Crew Support",
  ];

  return (
   <div className="bg-[#DAEBE8]">
     <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-96 flex items-center justify-center text-white" style={{ backgroundImage: "url('/images/filmmaking.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Filmmaking Support in Bangladesh</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Pathfriend Tours offers the best support for any kind of filmmaking in Bangladesh.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed mb-10">
          <p>
            We have worked on professional films including feature films, documentary films, and wildlife projects around Bangladesh. 
            Our filmmaking support services ensure your production runs smoothly from start to finish.
          </p>
        </div>

        {/* Services List */}
        <div className="grid md:grid-cols-2 gap-6">
          {servicesList.map((service, idx) => (
            <div key={idx} className="flex items-start bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <PiFilmScriptLight size={40} className="text-[#137257] mr-4 mt-1" />
              <p className="text-gray-700 text-base">{service}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-6">
            Get in touch for your filmmaking support and experience professional quality management.
          </p>
          <Link
            href="/Contact-Us"
            className="bg-[#137257] text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Contact Now
          </Link>
        </div>
      </section>
    </div>
   </div>
  );
}

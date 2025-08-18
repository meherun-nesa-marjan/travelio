"use client";
import { useEffect, useState } from "react";
import { IoHeartOutline } from "react-icons/io5";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import Link from "next/link";

export default function ToursGrid() {
  const [tours, setTours] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/Data/tours.json")
      .then((res) => res.json())
      .then((data) => setTours(data));
  }, []);

  const categories = ["All", ...new Set(tours.map((t) => t.category))];

  const filteredTours = tours.filter((tour) => {
    const matchesLocation = tour.location
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "All" || tour.category === category;
    return matchesLocation && matchesCategory;
  });

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) =>
      i + 1 <= Math.floor(rating) ? (
        <AiFillStar key={i} className="text-yellow-500" />
      ) : (
        <AiOutlineStar key={i} className="text-yellow-500" />
      )
    );
  };

  return (
    <div className="bg-[#DAEBE8] py-12">
      <section className="w-[90%] lg:max-w-7xl mx-auto">
        <h2 className="text-3xl text-[#137257] font-bold text-center mb-10">
          All Tours
        </h2>

        <div className="mb-6 flex flex-col sm:flex-row justify-center gap-4">
          <input
            type="text"
            placeholder="Search by location..."
            className="border rounded-lg px-4 py-2 w-72 shadow-sm focus:outline-none focus:ring focus:ring-[#137257]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border rounded-lg px-4 py-2 w-52 shadow-sm focus:outline-none focus:ring focus:ring-[#137257]"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2  lg:grid-cols-3">
          {filteredTours.length > 0 ? (
            filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col"
              >
                <div className="relative">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-56 w-full object-cover"
                  />
                  <IoHeartOutline className="absolute top-3 right-3 text-2xl text-white hover:text-red-500 cursor-pointer" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {tour.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {tour.location}
                    </p>
                    <p className="text-gray-700 text-sm mb-3">
                      {tour.description}
                    </p>
                    <div className="flex items-center mb-2">
                      {renderStars(tour.rating)}
                      <span className="ml-2 text-gray-600 text-sm">
                        ({tour.reviewsCount} reviews)
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm mb-3">
                      Duration: {tour.duration}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <p className="text-xl font-semibold text-[#137257]">
                      ৳ {tour.price}
                    </p>
                    <Link
                      href={`/Tours/${tour.id}`}
                      className="px-4 py-2 bg-[#137257] text-white rounded-lg text-sm hover:bg-[#0f5c45] transition"
                    >
                      See Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No tours found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

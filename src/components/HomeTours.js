"use client";
import { useEffect, useState } from "react";
import { IoHeartOutline } from "react-icons/io5";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import Link from "next/link";

export default function HomeTours() {
    const [tours, setTours] = useState([]);

    useEffect(() => {
        fetch("/Data/tours.json")
            .then((res) => res.json())
            .then((data) => setTours(data));
    }, []);

    const categories = [...new Set(tours.map((tour) => tour.category))];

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
                    Explore Categories
                </h2>

                {categories.map((category) => {
                    const categoryTours = tours
                        .filter((t) => t.category === category)
                        .slice(0, 6);

                    return (
                        <div key={category} className="mb-16">
                            <h3 className="text-2xl font-semibold mb-6 text-[#137257]">
                                {category}
                            </h3>
                            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2  lg:grid-cols-3">
                                {categoryTours.map((tour) => (
                                    <div
                                        key={tour.id}
                                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col"
                                    >
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={tour.image}
                                                alt={tour.title}
                                                className="h-56 w-full object-cover transform transition-transform duration-500 hover:scale-110"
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
                                ))}
                            </div>
                        </div>
                    );
                })}
            </section>
        </div>
    );
}

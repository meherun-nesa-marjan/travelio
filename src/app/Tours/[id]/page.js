"use client";

import { useEffect, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { useParams } from "next/navigation";
import Image from "next/image";
import { PiButterflyLight } from "react-icons/pi";

export default function TourDetails() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);

  useEffect(() => {
    fetch("/Data/tours.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((t) => t.id === parseInt(id));
        setTour(found);
      });
  }, [id]);

  if (!tour) return <p className="text-center py-20">Loading...</p>;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= Math.floor(rating) ? (
          <AiFillStar key={i} className="text-yellow-500" />
        ) : (
          <AiOutlineStar key={i} className="text-yellow-500" />
        )
      );
    }
    return stars;
  };

  return (
    <div className="bg-[#DAEBE8] py-12">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Tour Main Image */}
        <div className="relative w-full h-96">
          <div>
            <Image
              src={tour.image}
              alt={tour.title}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* About */}
        <div className="px-16 py-10">
          <h1 className="text-3xl font-bold mb-4">{tour.title}</h1>
          <div className="flex items-center mb-4">
            {renderStars(tour.rating)}
            <span className="ml-2 text-gray-600">({tour.reviewsCount} reviews)</span>
          </div>
          <p className="text-gray-700 mb-6">{tour.about}</p>
          {/* Info */}
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold">Location</h3>
              <p className="text-gray-600">{tour.location}</p>
            </div>
            <div>
              <h3 className="font-semibold">Duration</h3>
              <p className="text-gray-600">{tour.duration}</p>
            </div>
            <div>
              <h3 className="font-semibold">Included</h3>
              <ul className=" text-gray-600">
                {tour.included.map((item, idx) => (
                  <li key={idx} className="flex items-center"><PiButterflyLight className="text-[#137257] font-bold mr-2" />{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Not Included</h3>
              <ul className=" text-gray-600">
                {tour.notIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-center"><PiButterflyLight className="text-[#137257] font-bold mr-2" />{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tour Plan */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Tour Plan</h2>
          </div>
          <ol className="relative border-s border-gray-200 dark:border-gray-700">
            {tour.tourPlan.map((plan, idx) => (
              <li key={idx} className="mb-10 ms-6">
                {/* Circle icon */}
                <span className="absolute flex items-center text-center mx-auto justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
                  <PiButterflyLight size={'20'} className="text-[#137257] font-bold mr-2" />
                  <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z" />

                </span>

                {/* Day + Activity */}
                <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                  {plan.day}:
                </h3>
                <p className="text-base font-normal text-gray-500 dark:text-gray-400">
                  {plan.activity}
                </p>
              </li>
            ))}
          </ol>
          {/* Google Map */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Location on Map</h2>
            <iframe
              src={`https://www.google.com/maps?q=${tour.location}&output=embed`}
              width="100%"
              height="300"
              className="rounded-lg"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* Gallery */}
          {tour.gallery && tour.gallery.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-3">Gallery</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {tour.gallery.map((img, idx) => (
                  <div key={idx} className="relative w-full h-48">
                    <img src={img} alt={`Gallery ${idx + 1}`} fill className="object-cover rounded-lg max-h-full w-full" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          {tour.reviews && tour.reviews.length > 0 && (
            <div className="my-6">
              <h2 className="text-2xl font-bold mb-3">Reviews</h2>
              <ol className="border border-gray-100 rounded-lg bg-gray-50 divide-y divide-gray-200">
                {tour.reviews.map((rev, idx) => (
                  <li key={idx} className="p-4 flex items-start gap-4 hover:bg-gray-100 transition">
                    {/* User Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-[#137257] flex items-center justify-center text-white font-bold text-lg">
                        {rev.name ? rev.name.charAt(0).toUpperCase() : "U"}
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="flex-1 text-gray-600">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">{rev.name}</span>
                        <span className="flex">{renderStars(rev.rating)}</span>
                      </div>
                      <p className="text-sm mt-1">{rev.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

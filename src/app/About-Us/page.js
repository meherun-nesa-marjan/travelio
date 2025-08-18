import Image from "next/image";
import { PiButterflyLight } from "react-icons/pi";

export default function AboutUs() {
    return (
        <div className="">
            {/* About Section */}
            <h2 className="text-3xl font-bold text-center py-10 text-[#137257]">About Travelio</h2>
            <div className="bg-[#DAEBE8] w-full py-8">

                <div className="grid w-[90%] lg:max-w-7xl mx-auto lg:grid-cols-2 items-center">
                    <div>
                        <Image
                            src="/Images/about.jpg"
                            alt="About Us"
                            width={500}
                            height={200}
                            className="rounded-2xl shadow-lg object-cover"
                        />
                    </div>
                    <div>

                        <p className="text-gray-600 leading-relaxed mb-3">
                            Welcome to <span className="font-semibold">Travelio</span>, your trusted
                            companion for unforgettable journeys.
                            Travelio Tour Operator is a leading local tour operators in Bangladesh, won World Travel Award 2020-2023, Travel and Hospitality Award 2021 for excellent services. We started our journey in Tourism Industry since 2000.  We believe traveling is more than
                            reaching a destination — it’s about creating stories, discovering cultures,
                            and making lasting connections.It has been long years of experience, understanding and assuring quality. We present the notable difference between Travel Service and ‘Hospitality’
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            From breathtaking natural escapes to cultural adventures, we handpick
                            tours that allow you to explore the hidden gems of Bangladesh and beyond.
                            With us, every trip becomes a memory to cherish. 🌍
                        </p>
                    </div>
                </div>

            </div>
            {/* What Makes Us Different */}
            <div className="py-10">
                <h2 className="text-3xl font-bold text-center text-[#137257]">
                    What Makes Us Different
                </h2>
            </div>
            <div className="bg-[#DAEBE8] py-10">
                <div className="w-[90%] lg:max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
                    {[
                        {
                            title: "Free Cancellation & Booking Policy",
                            desc: "We offer free cancellation & booking Policy for any tour. In some cases, you can cancel or book the tour on the day before it starts. Please check our Booking & Cancellation Policy to know more about each tour.",
                        },
                        {
                            title: "Safe & Sustainable Travel",
                            desc: "We ensure eco-friendly practices and prioritize your safety with trusted travel standards.We assure safety on every step maintaining rules awareness and offering healthy food. We focus on sustainability of nature and eco-friendly travel.",
                        },
                        {
                            title: "High Quality Service Assurance",
                            desc: "We assure the quality services for every single trip with best tour plan, high rated accommodations, transportations and quality food. Our full time knowledgeable and accompanied guide are committed to make it perfect.",
                        },
                        {
                            title: "Veteran Local Agency",
                            desc: "Our experiences of many years in tourism  will  pleasure you by it’s nature. Through the good relationship with the locality and the authority, our services are highly occupied, travel friendly, 100% secured and conductive.",
                        },
                        {
                            title: "Local Experiences",
                            desc: "Our package focus on the local places, people & culture. Traditional attractions, foods, rides and festivals are highly prior to the itinerary to present a real Bangladeshi way of living.",
                        },
                        {
                            title: "Special Group Tour Offer",
                            desc: "We offering best rate for your group tour of any number. Firstly, we prefer a private arrangement for a trip to make it comfortable and enjoyable with our extraordinary services.",
                        },
                        {
                            title: "Private & Small Group",
                            desc: "We offer the best way to make your trip private and comfortable. Any number of travelers are welcome to have a great experience of visiting in your own way. But if anyone wants to join in a package, we have a scheduled tour with maximum group of 6 in any destination.",
                        },
                        {
                            title: "Best Price Deal",
                            desc: "We guaranty the lower price for every single trip. Good working relationships with direct local owners of properties or services allowed us to give you a lower price.",
                        },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="p-5 hover:shadow-md transition flex flex-col items-center text-center  rounded-xl"
                        >
                            <PiButterflyLight size={50} className="text-[#137257] mb-3" />
                            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                            <p className=" text-sm leading-relaxed">{item.desc}</p>
                        </div>

                    ))}
                </div>
            </div>

            {/* Our Motive */}
            <div className="text-center">
                <h2 className="text-3xl font-bold py-10 text-[#137257]">Our Motive</h2>

            </div>
            <div className="bg-[#DAEBE8] py-10">
                <div className="w-[90%] lg:max-w-7xl mx-auto">
                    <p className="leading-relaxed">
                        We are fully experienced in any private and group tour in Bangladesh offer a solution for visiting Bangladesh to make your travel pleasant. We focus on meeting expectations & satisfaction of every guest visiting our country and try to help you organize your stay in the best way.
                        <br></br>

                        Our unique and custom tours are designed to give you the opportunity to see Bangladesh from unusual viewpoints. Through our website we try to supply you with as much information as we can to give you opportunity to check all possibilities before making any travel arrangements. We are continually developing the travel guide section so you can find here all the information you need before coming to Bangladesh.
                        <br></br>

                        Our aim is to make your stay in Bangladesh an unforgettable experience. We hope you will decide to ask us for help and we look forward to being at your service. We also invite to cooperation travel agencies from all over the world who wish to supply work with high-quality services in Bangladesh.
                        <br></br>
                        At Travelio, our motive is simple: to create unforgettable travel
                        experiences that inspire joy, adventure, and cultural connection.
                        We aim to make your journeys stress-free, affordable, and full of
                        lasting memories. Whether you’re traveling solo, with family, or in
                        groups, our commitment is to give you the best travel experience possible. ✨
                    </p>
                </div>
            </div>
        </div>
    );
}

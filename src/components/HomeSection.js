import Image from "next/image";

export default function HomeSection() {
    return (
        <div className="bg-[#DAEBE8]">
            <div className="w-6xl mx-auto py-10">
                <div className="bg-white p-10 rounded-xl">
                    <p className="py-5">
                        Bangladesh is a land of river and smiling people in South Asia, exhilarating mix with fascinating history, vibrant cultures and panoramic beauty of nature is waiting to welcome you. The worlds single largest mangrove forest, ruins of the largest Buddhist monastery, colorful Indigenous groups, the mystery of hilly regions, longest unbroken sea-beach & the flourishing islands, endless tea plantations, and the generous people are a lifetime experience for travelers.

                    </p>
                    <div className="grid md:grid-cols-4 gap-3">
                        <div className="flex gap-3">
                            <Image
                                src="/Images/meet-bangladesh.png"
                                alt="About Us"
                                width={60}
                                height={60}
                                className="object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Meet Bangladesh</h2>
                                <p>Land, People & Culture</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Image
                                src="/Images/things-to-do.png"
                                alt="About Us"
                                width={60}
                                height={60}
                                className=" object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Meet Bangladesh</h2>
                                <p>Land, People & Culture</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Image
                                src="/Images/Places-to-visit.png"
                                alt="About Us"
                                width={60}
                                height={60}
                                className="object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Meet Bangladesh</h2>
                                <p>Land, People & Culture</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Image
                                src="/Images/world-heritage.png"
                                alt="About Us"
                                width={60}
                                height={60}
                                className=" object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Meet Bangladesh</h2>
                                <p>Land, People & Culture</p>
                            </div>
                        </div>


                    </div>
                </div>
                <div className="bg-white w-5xl rounded-3xl p-2 my-10">About Ourself</div>
                <div className="bg-white my-5 p-10 rounded-xl relative">

                    <div className="flex">
                          <Image
                                src="/Images/23.png"
                                alt="About Us"
                                width={60}
                                height={60}
                                className=" object-cover mr-3"
                            />

                        <div>
                            <h1 className="font-bold text-2xl">Pathfriend Tour Operator</h1>
                            <h4>An award winning & experienced local tour operator</h4>
                        </div>
                    </div>
                    <p className="py-7">Travelio Tour Operator is a local tour operator & your travel solution in Bangladesh determined to provide a unique and satisfying travel experience. Our high qualified services, comfortable tour planning, guides with spacious knowledge of local information and the affordable price will make your trip enjoyable and special. If you want to explore Bangladesh completely rich, we are here with experiences to make it memorable</p>
                    <div className="bg-[#137257] px-6 py-2 text-white fixed left-4 bottom-1">Know More</div>


                </div>
            </div>
        </div>
    );
}

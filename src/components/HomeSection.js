import Image from "next/image";
import Link from "next/link";

export default function HomeSection() {
    return (
        <div className="bg-[#DAEBE8]">
            <div className="w-[90%] lg:max-w-7xl mx-auto py-10">
                <div className="bg-white p-10 rounded-xl">
                   <div>
                     <p className="py-5">
                        Bangladesh is a land of river and smiling people in South Asia, exhilarating mix with fascinating history, vibrant cultures and panoramic beauty of nature is waiting to welcome you. The worlds single largest mangrove forest, ruins of the largest Buddhist monastery, colorful Indigenous groups, the mystery of hilly regions, longest unbroken sea-beach & the flourishing islands, endless tea plantations, and the generous people are a lifetime experience for travelers.

                    </p>
                   </div>
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-3">
                        <div className="flex gap-3 items-center">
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
                        <div className="flex gap-3 items-center">
                            <Image
                                src="/Images/things-to-do.png"
                                alt="About Us"
                                width={70}
                                height={70}
                                className=" object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Things To Do</h2>
                                <p>Festivals, activities & events </p>
                            </div>
                        </div>
                        <div className="flex gap-3 items-center">
                            <Image
                                src="/Images/Places-to-visit.png"
                                alt="About Us"
                                width={70}
                                height={60}
                                className="object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Places To Visit</h2>
                                <p>Wrold Famus & Popular List </p>
                            </div>
                        </div>
                        <div className="flex gap-3 items-center">
                            <Image
                                src="/Images/world-heritage.png"
                                alt="About Us"
                                width={70}
                                height={60}
                                className=" object-cover"
                            />
                            <div>
                                <h2 className="font-bold">Wrold Heritage</h2>
                                <p>UNESCO sites</p>
                            </div>
                        </div>


                    </div>
                </div>
                <div className="bg-white max-w-3xl rounded-3xl py-2 pl-5 my-10">About Ourself</div>
                <div className="bg-white my-5 p-10 rounded-xl">
                    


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
                    <p className="py-7 relative">Travelio Tour Operator is a local tour operator & your travel solution in Bangladesh determined to provide a unique and satisfying travel experience. Our high qualified services, comfortable tour planning, guides with spacious knowledge of local information and the affordable price will make your trip enjoyable and special. If you want to explore Bangladesh completely rich, we are here with experiences to make it memorable</p>
                    <Link href={'/About-Us'} className="bg-[#137257] px-6 py-2 text-white">Know More</Link>

                </div>
            </div>
        </div>
    );
}

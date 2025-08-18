import Banner from "@/components/Banner";
import HomeSection from "@/components/HomeSection";
import ToursGrid from "@/components/ToursGrid";


export default function Home() {
  return (
    <div className="">
   <Banner></Banner>
   <HomeSection></HomeSection>
   <ToursGrid limit={6} showSearch={true} />
    </div>
  );
}

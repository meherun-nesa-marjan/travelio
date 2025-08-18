import Banner from "@/components/Banner";
import ToursGrid from "@/components/ToursGrid";


export default function Home() {
  return (
    <div className="">
   <Banner></Banner>
   <ToursGrid limit={6} showSearch={true} />
    </div>
  );
}

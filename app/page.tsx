import FeaturedCars from "@/components/FeaturedCars";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import NavBar from "@/components/NavBar";
import SearchBar from "@/components/SearchBar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#14161E]">
      <NavBar/>
      <HeroSlider/>
      <SearchBar/>
      <FeaturedCars/>
      <Footer/>
    </div>
  );
}

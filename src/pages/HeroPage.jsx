import HeroSection from "@/components/mycomponents/HeroSection";
import NavBar from "@/components/mycomponents/NavBar";

export default function HeroPage() {
  return (
    <div className="w-full  h-full flex flex-col items-center justify-center ">
      <NavBar />
      <HeroSection />
    </div>
  );
}

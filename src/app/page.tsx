import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesCta from "./components/ServicesCta";
import PortfolioCta from "./components/PortfolioCta";
import HomeCta from "./components/HomeCta";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <Hero />
      <ServicesCta  />
      <PortfolioCta />
      <HomeCta />
      <Footer />
    </div>
  );
}

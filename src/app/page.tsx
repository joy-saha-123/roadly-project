import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import Services from "@/components/sections/Services";
import AboutUs from "@/components/sections/AboutUs";
import Projects from "@/components/sections/Projects";
import WorkProcess from "@/components/sections/WorkProcess";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Blogs from "@/components/sections/Blogs";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white text-[#0B192C] antialiased">
      <Hero />
      <StatsBar />
      <Services />
      <Projects />
      <WorkProcess />
      <Team />
       <AboutUs />
      <Testimonials />
      <Blogs />
      <CtaBanner />
    </main>
  );
}
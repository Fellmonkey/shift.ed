import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FlashlightReveal from "@/components/flashlight-reveal";
import CourseCards from "@/components/course-cards";
import CodeGame from "@/components/code-game";
import Footer from "@/components/footer";
import CursorTrail from "@/components/cursor-trail";

export default function Home() {
  return (
    <>
      <CursorTrail />
      <Navbar />
      <main>
        <HeroSection />
        <FlashlightReveal />
        <CourseCards />
        <CodeGame />
        <Footer />
      </main>
    </>
  );
}

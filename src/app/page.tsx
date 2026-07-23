import About from "@/components/About";
import BackgroundTransition from "@/components/BackgroundTransition";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Hero from "@/components/Hero";
import TopNav from "@/components/TopNav";

export default function Home() {
  return (
    <>
      <TopNav />
      <div id="container">
        <a id="home" />
        <Hero />
        <a id="about" />
        <About />
        <a id="expertise" />
        <Expertise />
        <a id="experience" />
        <Experience />
        <a id="contact" />
        <Contact />
      </div>
      <BackgroundTransition />
    </>
  );
}

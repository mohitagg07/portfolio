import Header from "./components/Header";
import HeroScene from "./components/HeroScene";
import Projects from "./components/Projects";
import Story from "./components/Story";
import YouTube from "./components/YouTube";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Header />
      <main>
        <HeroScene />
        <Projects />
        <Story />
        <YouTube />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

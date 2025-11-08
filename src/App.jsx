import Navigate from "./components/Navigate";
import { HeroSection } from "./components/HeroSection";
import { ContactSection } from "./components/ContactHero";
import { Footer } from "./components/Footer";
import { TracksSection } from "./components/TracksSection";
import { StorySection } from "./components/StorySection";
import InstagramSection from "./components/InstagramSection";
function App() {
  return (
    <div className=" min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Navigate />
      <HeroSection />
      <StorySection></StorySection>
      <TracksSection></TracksSection>
      <InstagramSection></InstagramSection>
      <ContactSection></ContactSection>
      <Footer></Footer>
    </div>
  );
}

export default App;

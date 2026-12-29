import { Box } from "@chakra-ui/react";
import "./App.css";
import { Header } from "./Components/Header";
import { About } from "./Pages/About";
import Experience from "./Pages/Experience";
import Awards from "./Pages/Awards";
import Education from "./Pages/Education";
import ContactSection from "./Pages/ContactSection";
import GithubStatus from "./Pages/GithubStatus";
import { ProjectsSection } from "./Pages/Projects/ProjectSection";
import SkillsSection from "./Pages/Skills/SkillsSection";
import Tools from "./Tools/Tools";
import SimpleNav from "./Components/Navbar/NavMenueTest";

function App() {
  return (
    <Box className="main_container">
      <SimpleNav />
      <Box as="main" id="main-content">
        <Header />
        <About />
        <Experience />
        <Awards />
        <SkillsSection />
        <Tools />
        <ProjectsSection />
        <GithubStatus />
        <Education />
        <ContactSection />
      </Box>
    </Box>
  );
}

export default App;

import { Box, GridItem, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import {
  SiChakraui,
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiRedux,
} from "react-icons/si";
import { links } from "../../config/site";
import DukanImage from "../../Utilities/Projects.Images/Dukan_in_Img.png";
import FashionSquareImage from "../../Utilities/Projects.Images/fashion_square.png";
import RentomojoImage from "../../Utilities/Projects.Images/Rentomojo_App_Img.PNG";
import SkinStoreImage from "../../Utilities/Projects.Images/Skin_Store_App_Img.PNG";
import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    name: "Dukan.in",
    img: DukanImage,
    link: links.projects.dukan.demo,
    git: links.projects.dukan.github,
    about:
      "A team-built MERN e-commerce application inspired by Amazon, focused on a smooth and user-friendly online shopping experience.",
    stacks: [
      { name: "React", icon: SiReact },
      { name: "Redux", icon: SiRedux },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Express", icon: SiExpress },
      { name: "Chakra UI", icon: SiChakraui },
    ],
  },
  {
    name: "Fashion Square",
    img: FashionSquareImage,
    link: links.projects.fashionSquare.demo,
    git: links.projects.fashionSquare.github,
    about:
      "An e-commerce storefront inspired by LimeRoad, featuring clothing and accessories in a responsive, easy-to-use shopping experience.",
    stacks: [
      { name: "React", icon: SiReact },
      { name: "Redux", icon: SiRedux },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Chakra UI", icon: SiChakraui },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
  {
    name: "SkinStore",
    img: SkinStoreImage,
    link: links.projects.skinStore.demo,
    git: links.projects.skinStore.github,
    about:
      "A responsive cosmetics storefront that makes skincare, makeup, and haircare products easy to browse.",
    stacks: [
      { name: "React", icon: SiReact },
      { name: "Chakra UI", icon: SiChakraui },
      { name: "JavaScript", icon: SiJavascript },
      { name: "CSS", icon: SiCss3 },
    ],
  },
  {
    name: "Rentomojo",
    img: RentomojoImage,
    link: links.projects.rentomojo.demo,
    git: links.projects.rentomojo.github,
    about:
      "A collaborative rental-commerce storefront that helps customers browse products available for short-term rental.",
    stacks: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
];

export function ProjectsSection() {
  return (
    <Box as="section" className="site-section" id="projects">
      <Text className="section-eyebrow">Selected work</Text>
      <Heading as="h2" className="section-title projects-title">
        Projects
      </Heading>
      <SimpleGrid
        className="project-grid"
        columns={{ base: 1, lg: 2 }}
        spacing={{ base: 6, lg: 8 }}
        alignItems="stretch"
      >
        {projects.map((project) => (
          <GridItem key={project.name} minW={0}>
            <ProjectCard {...project} />
          </GridItem>
        ))}
      </SimpleGrid>
    </Box>
  );
}

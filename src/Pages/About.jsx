import { Box, Heading, Text } from "@chakra-ui/react";
import { site } from "../config/site";

export const About = () => (
  <Box as="section" id="about" className="site-section about-section">
    <Text className="section-eyebrow">About</Text>
    <Heading as="h2" className="section-title">
      {site.aboutHeadline}
    </Heading>
    <Text className="section-description">
      I’m {site.name}, a {site.roleTitle} who enjoys building products, solving
      engineering challenges, and turning ideas into reliable applications. Over
      the past {site.experienceYears} years, I've worked across the software
      development lifecycle — from understanding requirements and designing
      solutions to implementation, API integration, and delivering
      production-ready features. I value clean architecture, maintainable code,
      and thoughtful engineering decisions that make products easier to build,
      scale, and evolve.
    </Text>
    <Text className="about-location">
      {site.location} <span aria-hidden="true">·</span> Open to Frontend,
      Backend & Full-Stack opportunities
    </Text>
  </Box>
);

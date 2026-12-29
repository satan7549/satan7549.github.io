import { Box, Heading, Text } from "@chakra-ui/react";
import { BsMortarboardFill } from "react-icons/bs";

const education = [
  {
    qualification: "Full Stack Web Development",
    institution: "Masai School",
    period: "May 2022 – Apr 2023",
    location: "Bengaluru, India",
  },
  {
    qualification: "B.Tech. in Mechanical Engineering",
    institution: "Technocrats Institute of Technology (Excellence)",
    period: "Aug 2015 – Jun 2019",
    location: "Bhopal, India",
  },
];

const Education = () => (
  <Box as="section" id="education" className="site-section compact-section">
    <Text className="section-eyebrow">Education</Text>
    <Heading as="h2" className="section-title">
      Academic background
    </Heading>
    <Box className="education-grid">
      {education.map((item) => (
        <Box as="article" className="education-card" key={item.qualification}>
          <BsMortarboardFill className="education-icon" aria-hidden="true" />
          <Heading as="h3" className="card-title">
            {item.qualification}
          </Heading>
          <Text className="education-institution">{item.institution}</Text>
          <Text className="education-meta">
            {item.period} <span aria-hidden="true">·</span> {item.location}
          </Text>
        </Box>
      ))}
    </Box>
  </Box>
);

export default Education;

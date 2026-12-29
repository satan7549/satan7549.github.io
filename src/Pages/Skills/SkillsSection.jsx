import { Box, Heading, Text } from "@chakra-ui/react";

const skillGroups = [
  {
    title: "Frontend development",
    skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Next.js", "Redux", "Redux Saga", "Tailwind CSS"],
  },
  {
    title: "Backend development",
    skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Webhooks"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma"],
  },
  {
    title: "Testing & core concepts",
    skills: ["Jest", "React Testing Library", "Data Structures & Algorithms"],
  },
];

const SkillsSection = () => (
  <Box as="section" id="skills" className="site-section">
    <Text className="section-eyebrow">Technical skills</Text>
    <Heading as="h2" className="section-title">Tools for building across the stack</Heading>
    <Box className="skill-grid">
      {skillGroups.map(({ title, skills }) => (
        <Box key={title} className="skill-card">
          <Heading as="h3" className="card-title">{title}</Heading>
          <Box className="skill-tags">
            {skills.map((skill) => <Text as="span" key={skill}>{skill}</Text>)}
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export default SkillsSection;

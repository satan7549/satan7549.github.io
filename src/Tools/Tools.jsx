import { Box, Heading, Text } from "@chakra-ui/react";
import { BsGithub } from "react-icons/bs";
import { FaGitAlt } from "react-icons/fa";
import { SiJenkins, SiPostman, SiWebpack } from "react-icons/si";

const toolGroups = [
  {
    title: "Tools & platforms",
    tools: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: BsGithub },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Webpack", icon: SiWebpack },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    title: "AI development tools",
    tools: [{ name: "GitHub Copilot" }],
  },
];

const Tools = () => (
  <Box as="section" id="tools" className="site-section compact-section">
    <Text className="section-eyebrow">Workflow</Text>
    <Heading as="h2" className="section-title">
      Tools & platforms
    </Heading>
    <Box className="tools-groups">
      {toolGroups.map(({ title, tools }) => (
        <Box key={title} className="tools-group">
          <Heading as="h3" className="card-title">
            {title}
          </Heading>
          <Box className="tool-grid">
            {tools.map(({ name, icon: ToolIcon }) => (
              <Box key={name} className="tool-card">
                {ToolIcon && <ToolIcon aria-hidden="true" size={20} />}
                <Text>{name}</Text>
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export default Tools;

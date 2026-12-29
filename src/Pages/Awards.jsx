import { Box, Heading, Text } from "@chakra-ui/react";
import { BsAward } from "react-icons/bs";

const recognitionGroups = [
  {
    organization: "Tenarai",
    awards: [
      {
        title: "Star of the Month",
        date: "July 2025",
        detail:
          "For outstanding contribution, ownership, and consistent delivery.",
      },
      {
        title: "Spot Award",
        date: "June 2026",
        detail:
          "For exceptional performance and contribution to project delivery.",
      },
      {
        title: "PSI Award",
        date: "October 2026",
        detail: "For contributions to the Scheduling Board project.",
      },
    ],
  },
];

const Awards = () => (
  <Box as="section" id="awards" className="site-section compact-section">
    <Text className="section-eyebrow">Recognition</Text>
    <Heading as="h2" className="section-title">
      Awards &amp; recognition
    </Heading>
    <Box className="recognition-groups">
      {recognitionGroups.map((group) => (
        <Box
          as="article"
          className="recognition-panel"
          key={group.organization}
        >
          <Box className="recognition-group-header">
            <Heading as="h3" className="recognition-employer">
              {group.organization}
            </Heading>
            <Text className="recognition-group-label">
              Employer recognition
            </Text>
          </Box>
          <Box as="ul" className="recognition-list">
            {group.awards.map((award) => (
              <Box as="li" className="recognition-item" key={award.title}>
                <BsAward className="award-icon" aria-hidden="true" />
                <Box className="recognition-copy">
                  <Heading as="h4" className="card-title">
                    {award.title}
                  </Heading>
                  <Text className="recognition-detail">{award.detail}</Text>
                </Box>
                <Text className="award-date">{award.date}</Text>
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export default Awards;

import { Box, Heading, Text } from "@chakra-ui/react";

const roles = [
  {
    company: "Tenarai",
    title: "Software Engineer",
    period: "Jun 2024 – Present",
    location: "Noida, India",
    projects: [
      {
        name: "Mitchell International",
        description: "Pre-Estimate & Photo-Based Estimation · Insurance",
        technologies: [
          "React.js",
          "TypeScript",
          "JavaScript",
          "Redux Saga",
          "REST APIs",
          "Monorepo",
          "GitHub Copilot",
        ],
        contributions: [
          {
            category: "Frontend engineering",
            highlights: [
              "Owned delivery of 25+ production features, translating insurance estimation workflows into user-friendly React applications.",
              "Improved rendering and responsiveness with lazy loading, memoization, and code splitting.",
            ],
          },
          {
            category: "API integration & state",
            highlights: [
              "Integrated 50+ REST APIs and built Itinerary, Find Nearby, and Preview Route features for repair-facility discovery and route-based workflows.",
              "Designed structured Redux Saga workflows to manage asynchronous APIs and application state.",
            ],
          },
          {
            category: "Product delivery & reliability",
            highlights: [
              "Resolved production issues through systematic debugging and root-cause analysis.",
              "Collaborated with backend, QA, UI/UX, and product teams across 35+ Agile/Scrum sprint cycles, contributing to reviews, testing, and releases.",
            ],
          },
        ],
      },
    ],
    additionalResponsibilities:
      "Technical discussions, production support, and cross-functional coordination.",
  },
  {
    company: "Furation Tech Solution Pvt. Ltd.",
    title: "Full Stack Developer",
    period: "Jun 2023 – May 2024",
    location: "Mumbai, India",
    projects: [
      {
        name: "Fantomplay",
        description: "Mobile application · Company product",
        technologies: [
          "Node.js",
          "TypeScript",
          "Express.js",
          "PostgreSQL",
          "Prisma",
          "WebSockets",
          "Webhooks",
          "Razorpay",
          "AWS",
        ],
        contributions: [
          {
            category: "Backend development",
            highlights: [
              "Developed backend services for a multi-game platform covering cricket, movie quizzes, and Cricket Heroes.",
              "Designed REST APIs and optimized database queries for responsive backend operations.",
            ],
          },
          {
            category: "API integration & product delivery",
            highlights: [
              "Integrated the Roanuz Cricket API, WebSockets, and Webhooks for real-time scores, commentary, and match updates.",
              "Implemented OTP authentication for SMS and email, and integrated Razorpay payment workflows.",
            ],
          },
        ],
      },
      {
        name: "Reserve1st (GMS)",
        description: "Mobile & web application · Company product",
        technologies: [
          "Node.js",
          "TypeScript",
          "Express.js",
          "MongoDB",
          "AWS",
          "Firebase",
          "React",
        ],
        contributions: [
          {
            category: "Backend development & APIs",
            highlights: [
              "Developed backend services and REST APIs for a restaurant marketing and operations platform.",
              "Implemented authentication and authorization with role-based access control.",
            ],
          },
          {
            category: "Frontend & product workflows",
            highlights: [
              "Built responsive admin and user-facing React interfaces for restaurant management workflows.",
              "Created automated WhatsApp and email communication workflows with backend and notification services.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "Ervon Technology",
    title: "Junior Web Developer",
    period: "Mar 2021 – Apr 2022",
    location: "Mumbai, India",
    projects: [
      {
        name: "Right Ship",
        description: "Web application · Company product",
        technologies: [
          "React.js",
          "Redux",
          "Tailwind CSS",
          "Node.js",
          "Express.js",
          "MongoDB",
        ],
        contributions: [
          {
            category: "Frontend engineering",
            highlights: [
              "Built responsive, reusable React, Redux, and Tailwind CSS components for a consistent cross-device experience.",
            ],
          },
          {
            category: "Backend development & APIs",
            highlights: [
              "Developed a MERN maritime job portal for job search, applications, job postings, and application management.",
              "Built REST APIs and backend services for job postings, candidate applications, and application tracking.",
              "Designed MongoDB data models and queries for job, user, employer, and application data.",
            ],
          },
        ],
      },
    ],
  },
];

export const Experience = () => (
    <Box as="section" id="experience" className="site-section">
      <Text className="section-eyebrow">Career</Text>
      <Heading as="h2" className="section-title">
        Professional experience
      </Heading>
      <Box className="experience-list">
        {roles.map((role) => (
          <Box as="article" key={role.company} className="experience-card">
            <Box className="experience-heading">
              <Box>
                <Heading as="h3" className="card-title">
                  {role.title}
                </Heading>
                <Text className="experience-company">{role.company}</Text>
              </Box>
              <Text className="experience-meta">
                {role.period} <span aria-hidden="true">·</span> {role.location}
              </Text>
            </Box>
            <Box className="experience-projects">
              {role.projects.map((project) => (
                <Box
                  as="section"
                  key={project.name}
                  className="experience-project"
                  aria-label={project.name}
                >
                  <Heading as="h4" className="experience-project-title">
                    {project.name}
                  </Heading>
                  <Text className="experience-project-description">
                    {project.description}
                  </Text>
                  <Box
                    className="experience-technologies"
                    aria-label="Technologies"
                  >
                    {project.technologies.map((technology) => (
                      <Text as="span" key={technology}>
                        {technology}
                      </Text>
                    ))}
                  </Box>
                  <Box className="experience-contributions">
                    {project.contributions.map((contribution) => (
                      <Box
                        as="section"
                        key={contribution.category}
                        className="experience-contribution"
                        aria-label={contribution.category}
                      >
                        <Heading
                          as="h5"
                          className="experience-contribution-title"
                        >
                          {contribution.category}
                        </Heading>
                        <Box as="ul" className="experience-highlights">
                          {contribution.highlights.map((highlight) => (
                            <Text as="li" key={highlight}>
                              {highlight}
                            </Text>
                          ))}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
            {role.additionalResponsibilities && (
              <Text className="experience-additional">
                <strong>Additional responsibilities:</strong>{" "}
                {role.additionalResponsibilities}
              </Text>
            )}
          </Box>
        ))}
      </Box>
    </Box>
);

export default Experience;

import {
  Alert,
  AlertIcon,
  Box,
  Heading,
  Link,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import { links, site } from "../config/site";

const GithubStatus = () => {
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    const loadStats = async () => {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [userResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${site.githubUsername}`, { headers }),
          fetch(`https://api.github.com/users/${site.githubUsername}/repos?per_page=100`, { headers }),
        ]);

        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("GitHub stats are temporarily unavailable.");
        }

        const [user, repos] = await Promise.all([
          userResponse.json(),
          reposResponse.json(),
        ]);

        if (isCurrent) {
          setStats({
            repositories: user.public_repos,
            followers: user.followers,
            following: user.following,
            stars: repos.reduce((total, repository) => total + repository.stargazers_count, 0),
          });
        }
      } catch (error) {
        if (isCurrent) {
          setStatsError(
            error instanceof Error ? error.message : "Could not load GitHub stats."
          );
        }
      }
    };

    loadStats();
    return () => {
      isCurrent = false;
    };
  }, []);

  const statCards = stats
    ? [
        { label: "Public repositories", value: stats.repositories },
        { label: "Followers", value: stats.followers },
        { label: "Following", value: stats.following },
        { label: "Stars received", value: stats.stars },
      ]
    : [];

  return (
    <Box as="section" id="github" className="site-section">
      <Text className="section-eyebrow">Open source</Text>
      <Heading as="h2" className="section-title">GitHub activity</Heading>
      <Box className="calendar-wrap" role="region" aria-label="GitHub contribution calendar" tabIndex={0}>
        <GitHubCalendar
          hideTotalCount
          hideColorLegend
          username={site.githubUsername}
          theme={{
            light: ["#e6edf3", "#9bc2ff", "#6ea5f5", "#3978cc", "#1a4d91"],
            dark: ["#151e2b", "#253d5b", "#31598a", "#447fc4", "#9bc2ff"],
          }}
        />
      </Box>

      <Heading as="h3" className="stats-heading">Profile stats</Heading>
      {statsError ? (
        <Alert status="warning" className="github-alert">
          <AlertIcon />
          {statsError}{" "}
          <Link href={links.github} isExternal>
            View GitHub profile
          </Link>
        </Alert>
      ) : stats ? (
        <SimpleGrid className="stats-grid" columns={{ base: 2, md: 4 }} spacing={4}>
          {statCards.map(({ label, value }) => (
            <Box key={label} className="stat-card">
              <Text className="stat-value">{value.toLocaleString()}</Text>
              <Text className="stat-label">{label}</Text>
            </Box>
          ))}
        </SimpleGrid>
      ) : (
        <Text textAlign="center" color="var(--muted)" role="status">
          Loading GitHub stats…
        </Text>
      )}
    </Box>
  );
};

export default GithubStatus;

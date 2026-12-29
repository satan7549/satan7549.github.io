import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Link,
  Text,
} from "@chakra-ui/react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import ProfileImage from "../Utilities/My_Img.png";
import { startResumeDownload } from "../Utilities/resumeDownload";
import { links, site } from "../config/site";

const socialLinks = [
  { label: "LinkedIn", href: links.linkedin, icon: BsLinkedin },
  { label: "GitHub", href: links.github, icon: BsGithub },
  { label: "Email", href: links.emailCompose, icon: MdOutlineEmail },
];

export function Header() {
  return (
    <Box as="section" id="home" className="hero site-section">
      <Flex className="hero-grid">
        <Box className="hero-copy">
          <Text className="section-eyebrow">
            {site.name} · {site.roleTitle}
          </Text>

          <Heading as="h1" className="hero-title">
            {site.headline}
          </Heading>

          <Text className="hero-summary">{site.summary}</Text>

          <Flex
            className="hero-facts"
            wrap="wrap"
            aria-label="Profile highlights"
          >
            <Text>
              <strong>{site.experienceYears}</strong> years of experience
            </Text>
            <Text>{site.location} · Open to global opportunities</Text>
          </Flex>

          <Flex className="hero-actions" wrap="wrap">
            <Button as="a" href="#projects" className="button-primary">
              Explore projects
            </Button>

            <Button
              as="a"
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              onClick={startResumeDownload}
              className="button-secondary"
            >
              View &amp; download resume <span aria-hidden="true">↗</span>
            </Button>
          </Flex>

          <Flex className="hero-socials" aria-label="Social profiles">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="social-link"
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <Icon aria-hidden="true" />
                <Text>{label}</Text>
              </Link>
            ))}
          </Flex>
        </Box>

        <Box className="hero-portrait">
          <Box className="portrait-frame">
            <Image
              src={ProfileImage}
              alt={`${site.name}, ${site.roleTitle}`}
              width="100%"
              height="100%"
              objectFit="cover"
              objectPosition="center 25%"
              fetchPriority="high"
            />
          </Box>

          <Box className="portrait-caption">
            <Text className="portrait-location">{site.location}</Text>
            <Text className="portrait-focus">{site.roleTitle}</Text>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
}

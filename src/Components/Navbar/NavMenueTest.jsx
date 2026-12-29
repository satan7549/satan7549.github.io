import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  IconButton,
  Link,
  Stack,
} from "@chakra-ui/react";
import { CloseIcon, HamburgerIcon } from "@chakra-ui/icons";
import { startResumeDownload } from "../../Utilities/resumeDownload";
import { links, navigationLinks, site } from "../../config/site";

const SimpleNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main .site-section[id]")
    );

    if (sections.length === 0) return undefined;

    const updateCurrentSection = () => {
      const navBottom =
        document.querySelector(".nav-shell")?.getBoundingClientRect().bottom ??
        0;
      const currentSection = sections.reduce(
        (active, section) =>
          section.getBoundingClientRect().top <= navBottom ? section : active,
        sections[0]
      );
      const nextHash = `#${currentSection.id}`;

      if (window.location.hash !== nextHash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}${nextHash}`
        );
      }
    };

    window.addEventListener("scroll", updateCurrentSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateCurrentSection);
    };
  }, []);

  return (
    <Box as="header" className="nav-shell">
      <Flex className="nav-inner">
        <Link href="#main-content" className="skip-link">
          Skip to main content
        </Link>
        <Link
          href="#home"
          className="nav-brand"
          aria-label={`${site.name} home`}
        >
          <Heading as="span">{site.name}</Heading>
        </Link>

        <Box as="nav" aria-label="Primary navigation" className="desktop-nav">
          {navigationLinks.map(({ label, target }) => (
            <Link key={target} href={`#${target}`} className="nav-link">
              {label}
            </Link>
          ))}
          <Button
            as="a"
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            onClick={startResumeDownload}
            className="button-nav"
          >
            Resume <span aria-hidden="true">↗</span>
          </Button>
        </Box>

        <IconButton
          className="menu-toggle"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
          onClick={() => setIsOpen((open) => !open)}
        />
      </Flex>

      {isOpen && (
        <Stack
          as="nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mobile-nav"
        >
          {navigationLinks.map(({ label, target }) => (
            <Link
              key={target}
              href={`#${target}`}
              className="nav-link"
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Button
            as="a"
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            className="button-nav"
            onClick={() => {
              startResumeDownload();
              setIsOpen(false);
            }}
          >
            Resume <span aria-hidden="true">↗</span>
          </Button>
        </Stack>
      )}
    </Box>
  );
};

export default SimpleNav;

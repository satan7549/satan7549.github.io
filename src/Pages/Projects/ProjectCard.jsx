import { BsGithub, BsLink45Deg } from "react-icons/bs";
import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Text,
} from "@chakra-ui/react";
import styles from "../../Styles/ProjectsSection.module.css";

export function ProjectCard({ name, img, git, link, stacks, about }) {
  return (
    <Box
      h="full"
      display="flex"
      flexDirection="column"
      role="group"
      overflow="hidden"
      border="1px solid"
      borderColor="var(--line)"
      borderRadius="18px"
      bg="var(--surface)"
      boxShadow="0 14px 40px rgba(0,0,0,0.18)"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{
        transform: "translateY(-5px)",
        boxShadow: "0 22px 50px rgba(0,0,0,0.3)",
      }}
    >
      <Box aspectRatio={16 / 9} overflow="hidden" bg="var(--surface-raised)">
        <Image
          src={img}
          alt={`${name} project preview`}
          w="full"
          h="full"
          objectFit="cover"
          objectPosition="top"
          loading="lazy"
          transition="transform 0.35s ease"
          _groupHover={{ transform: "scale(1.03)" }}
        />
      </Box>

      <Flex flex="1" direction="column" p={{ base: 5, md: 6 }}>
        <Heading
          as="h3"
          fontFamily="Space Grotesk"
          fontSize={{ base: "lg", md: "xl" }}
          color="var(--text)"
          mb={2}
        >
          {name}
        </Heading>
        <Text
          color="var(--muted)"
          fontSize={{ base: "sm", md: "md" }}
          lineHeight="1.7"
          textAlign="left"
          noOfLines={3}
        >
          {about}
        </Text>

        <HStack
          mt={4}
          spacing={3}
          align="center"
          flexWrap="wrap"
          rowGap={3}
        >
          {stacks.map(({ name: stackName, icon: StackIcon }) => (
            <Box
              key={`${name}-${stackName}`}
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              minW="56px"
              p={2}
              borderRadius="10px"
              bg="var(--surface-raised)"
              fontSize="xs"
              color="var(--muted)"
              textAlign="center"
            >
              <StackIcon className={styles.stackIcon} aria-hidden="true" />
              <Text>{stackName}</Text>
            </Box>
          ))}
        </HStack>

        <Flex
          mt="auto"
          pt={5}
          gap={3}
          borderTop="1px solid"
          borderColor="var(--line)"
        >
          <Button
            as="a"
            href={git}
            target="_blank"
            rel="noreferrer"
            flex="1"
            variant="outline"
            borderColor="var(--line)"
            color="var(--text)"
            leftIcon={<Icon as={BsGithub} />}
            _hover={{ borderColor: "var(--accent)", color: "var(--accent)", bg: "var(--accent-surface)" }}
          >
            Code
          </Button>
          <Button
            as="a"
            href={link}
            target="_blank"
            rel="noreferrer"
            flex="1"
            bg="var(--accent)"
            color="var(--page)"
            leftIcon={<Icon as={BsLink45Deg} />}
            _hover={{ bg: "var(--accent-strong)" }}
          >
            Live demo
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}

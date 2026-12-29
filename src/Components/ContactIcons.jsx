import { IconButton, Stack } from "@chakra-ui/react";
import { MdOutlineEmail } from "react-icons/md";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { links } from "../config/site";

const ContactIcon = () => {
  return (
    <Stack
      align="center"
      justify="flex-start"
      direction="row"
      spacing={3}
      className="contact-socials"
    >
      <IconButton
        as="a"
        href={links.emailCompose}
        target="_blank"
        rel="noreferrer"
        aria-label="Email"
        title="Email"
        variant="ghost"
        icon={<MdOutlineEmail size="22px" />}
      />
      <IconButton
        as="a"
        href={links.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
        variant="ghost"
        icon={<BsGithub size="20px" />}
      />
      <IconButton
        as="a"
        href={links.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        variant="ghost"
        icon={<BsLinkedin size="20px" />}
      />
    </Stack>
  );
};

export default ContactIcon;

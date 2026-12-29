import { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { BsPerson } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import ContactIcon from "../Components/ContactIcons";
import { startResumeDownload } from "../Utilities/resumeDownload";
import { links, site } from "../config/site";

const getEmailValidationError = (value, nativeValid = true) => {
  const email = value.trim();
  const atIndex = email.indexOf("@");

  if (!email) return "Enter your email address.";
  if (!nativeValid) return "Enter a valid email address.";
  if (
    email.length > 254 ||
    atIndex <= 0 ||
    atIndex !== email.lastIndexOf("@")
  ) {
    return "Enter a valid email address.";
  }

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  const domainLabels = domain.split(".");
  const validDomainLabel = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;

  if (
    localPart.length > 64 ||
    /[\s@]/.test(localPart) ||
    localPart.startsWith(".") ||
    localPart.endsWith(".") ||
    localPart.includes("..") ||
    domain.length > 253 ||
    domainLabels.length < 2 ||
    domainLabels.some(
      (label) => label.length > 63 || !validDomainLabel.test(label),
    ) ||
    domainLabels[domainLabels.length - 1].length < 2
  ) {
    return "Enter a valid email address.";
  }

  return "";
};

const ContactSection = () => {
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [emailError, setEmailError] = useState("");
  const isSubmitting = submissionStatus === "sending";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const emailInput = form.querySelector('input[name="email"]');
    const validationError = getEmailValidationError(
      emailInput.value,
      emailInput.checkValidity(),
    );

    if (validationError) {
      setEmailError(validationError);
      emailInput.focus();
      return;
    }

    emailInput.value = emailInput.value.trim();
    setEmailError("");
    setSubmissionStatus("sending");

    try {
      const response = await fetch(links.contactFormAjax, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();

      if (!response.ok || ![true, "true"].includes(result.success)) {
        setSubmissionStatus("error");
        return;
      }

      form.reset();
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  };

  return (
    <Box as="section" id="contact" className="site-section contact-section">
      <Text className="section-eyebrow">Get in touch</Text>
      <Heading as="h2" className="section-title">
        Let’s build something useful.
      </Heading>
      <Text className="section-description">
        Have a role or project in mind? I’d be glad to hear from you.
      </Text>

      <SimpleGrid
        className="contact-grid"
        columns={{ base: 1, md: 2 }}
        spacing={8}
      >
        <Box className="contact-details">
          <Heading as="h3" className="card-title">
            Contact details
          </Heading>
          <Text>
            <strong>Email</strong>
            <a href={links.emailCompose} target="_blank" rel="noreferrer">
              {site.email}
            </a>
          </Text>
          <Text>
            <strong>Phone</strong>
            <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>{site.phone}</a>
          </Text>
          <Text>
            <strong>Portfolio</strong>
            <a href={site.portfolioUrl}>{site.portfolioUrl}</a>
          </Text>
          <ContactIcon />
        </Box>
        <Box className="contact-form-card">
          <form
            action={links.contactForm}
            method="POST"
            target="_blank"
            onSubmit={handleSubmit}
          >
            <input
              type="hidden"
              name="_subject"
              value="New message from your portfolio"
            />
            <input type="hidden" name="_template" value="table" />
            <FormControl isRequired>
              <FormLabel htmlFor="contact-name">Name</FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none" aria-hidden="true">
                  <BsPerson />
                </InputLeftElement>
                <Input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </InputGroup>
            </FormControl>
            <FormControl isRequired isInvalid={Boolean(emailError)} mt={4}>
              <FormLabel htmlFor="contact-email">Email</FormLabel>
              <InputGroup>
                <InputLeftElement pointerEvents="none" aria-hidden="true">
                  <MdOutlineEmail />
                </InputLeftElement>
                <Input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="Your email"
                  aria-describedby={
                    emailError ? "contact-email-error" : undefined
                  }
                  onBlur={(event) => {
                    const email = event.currentTarget.value.trim();
                    event.currentTarget.value = email;

                    if (!email) {
                      setEmailError("");
                      return;
                    }

                    setEmailError(
                      getEmailValidationError(
                        email,
                        event.currentTarget.validity.valid,
                      ),
                    );
                  }}
                  onInvalid={(event) =>
                    setEmailError(
                      event.currentTarget.validity.valueMissing
                        ? "Enter your email address."
                        : "Enter a valid email address.",
                    )
                  }
                  onChange={() => {
                    if (emailError) setEmailError("");
                  }}
                />
              </InputGroup>
              <FormErrorMessage id="contact-email-error">
                {emailError}
              </FormErrorMessage>
            </FormControl>
            <FormControl isRequired mt={4}>
              <FormLabel htmlFor="contact-message">Message</FormLabel>
              <Textarea
                id="contact-message"
                name="message"
                required
                placeholder="How can I help?"
                rows={5}
                resize="vertical"
              />
            </FormControl>
            <Button
              type="submit"
              className="button-primary"
              mt={5}
              width="full"
              isLoading={isSubmitting}
              loadingText="Sending"
            >
              Send message
            </Button>
          </form>
          {submissionStatus === "success" && (
            <Text
              role="status"
              aria-live="polite"
              mt={4}
              color="var(--success)"
            >
              Thanks, your message was sent. I’ll be in touch soon.
            </Text>
          )}
          {submissionStatus === "error" && (
            <Text role="alert" mt={4} color="#ff9b9b">
              Your message could not be sent. Please try again or{" "}
              <a href={links.emailCompose} target="_blank" rel="noreferrer">
                email me directly
              </a>
              .
            </Text>
          )}
        </Box>
      </SimpleGrid>
      <Box className="contact-resume-link">
        <Text>Prefer a quick overview?</Text>
        <Button
          as="a"
          href={links.resume}
          target="_blank"
          rel="noreferrer"
          onClick={startResumeDownload}
          variant="link"
          color="var(--accent)"
        >
          View &amp; download my resume <span aria-hidden="true">↗</span>
        </Button>
      </Box>
    </Box>
  );
};

export default ContactSection;

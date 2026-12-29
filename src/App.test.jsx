import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import ContactSection from "./Pages/ContactSection";
import { links, site } from "./config/site";

afterEach(() => {
  vi.unstubAllGlobals();
});

const renderApp = () =>
  render(
    <ChakraProvider>
      <App />
    </ChakraProvider>
  );

const renderContactSection = () =>
  render(
    <ChakraProvider>
      <ContactSection />
    </ChakraProvider>
  );

const fillContactForm = () => {
  fireEvent.change(screen.getByPlaceholderText("Your name"), {
    target: { value: "Taylor Example" },
  });
  fireEvent.change(screen.getByPlaceholderText("Your email"), {
    target: { value: "taylor@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("How can I help?"), {
    target: { value: "Hello from the portfolio." },
  });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));
};

describe("portfolio app", () => {
  it("renders the profile and updates the URL as sections are scrolled", () => {
    renderApp();

    expect(
      screen.getByRole("heading", { level: 1, name: site.headline })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: site.email })).toHaveAttribute(
      "href",
      links.emailCompose
    );
    expect(
      screen.getByRole("link", { name: /view & download resume/i })
    ).toHaveAttribute("target", "_blank");

    const resumeLink = screen.getByRole("link", {
      name: /view & download resume/i,
    });
    fireEvent.click(resumeLink);
    expect(
      document.getElementById("resume-download-frame")
    ).toHaveAttribute("src", links.resumeDownload);

    const sectionTops = {
      home: -800,
      about: -120,
      experience: 24,
      awards: 500,
      skills: 900,
      tools: 1200,
      projects: 1500,
      github: 1800,
      education: 2100,
      contact: 2400,
    };
    document.querySelectorAll("main .site-section[id]").forEach((section) => {
      vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
        top: sectionTops[section.id],
      });
    });
    vi.spyOn(document.querySelector(".nav-shell"), "getBoundingClientRect")
      .mockReturnValue({ bottom: 76 });

    fireEvent.scroll(window);

    expect(window.location.hash).toBe("#experience");
    window.history.replaceState(window.history.state, "", "/");
  });

  it("submits contact messages to FormSubmit and shows success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    renderContactSection();

    fillContactForm();

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/message was sent/i);
    });
    expect(fetchMock).toHaveBeenCalledWith(
      links.contactFormAjax,
      expect.objectContaining({ method: "POST" })
    );

    const requestBody = fetchMock.mock.calls[0][1].body;
    expect(requestBody.get("name")).toBe("Taylor Example");
    expect(requestBody.get("email")).toBe("taylor@example.com");
    expect(requestBody.get("message")).toBe("Hello from the portfolio.");
  });

  it("shows an inline error and blocks malformed email addresses", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderContactSection();

    fireEvent.change(screen.getByPlaceholderText("Your name"), {
      target: { value: "Taylor Example" },
    });
    fireEvent.change(screen.getByPlaceholderText("Your email"), {
      target: { value: "person@@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("How can I help?"), {
      target: { value: "Hello from the portfolio." },
    });
    fireEvent.blur(screen.getByPlaceholderText("Your email"));

    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows the required email error only after validation is triggered", () => {
    renderContactSection();
    const emailInput = screen.getByPlaceholderText("Your email");

    fireEvent.blur(emailInput);
    expect(
      screen.queryByText("Enter your email address.")
    ).not.toBeInTheDocument();

    fireEvent.invalid(emailInput);
    expect(screen.getByText("Enter your email address.")).toBeInTheDocument();
  });

  it("shows a clear error if the contact service rejects a submission", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ success: "false" }),
      })
    );
    renderContactSection();

    fillContactForm();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /could not be sent/i
    );
  });
});

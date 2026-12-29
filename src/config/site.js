export const site = {
  name: "Satan Sharma",
  roleTitle: "Software Engineer",
  headline: "Building Web Products From Interface to Infrastructure.",
  summary:
    "Software Engineer with 4+ years of experience building web applications using React.js, Node.js, TypeScript, and modern web technologies.",
  
  aboutHeadline: "I turn complex problems into practical software solutions.",
  email: "satanshamra7549@gmail.com",
  phone: "+91 89823 85903",
  githubUsername: "satan7549",
  location: "Ghaziabad, Uttar Pradesh",
  experienceYears: "4+",
  portfolioUrl: "https://satan7549.github.io",
};

export const links = {
  emailCompose: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    site.email
  )}`,
  resume:
    "https://drive.google.com/file/d/1vJQ7onOa8260lPzZ-zGGhG8SovRJuEN5/view?usp=drive_link",
  resumeDownload:
    "https://drive.google.com/uc?export=download&id=1vJQ7onOa8260lPzZ-zGGhG8SovRJuEN5",
  github: `https://github.com/${site.githubUsername}`,
  linkedin: "https://www.linkedin.com/in/satansharma-7549/",
  contactForm: "https://formsubmit.co/5957675535b8962e3e2f31f2638049c1",
  contactFormAjax:
    "https://formsubmit.co/ajax/5957675535b8962e3e2f31f2638049c1",
  projects: {
    dukan: {
      demo: "https://frontend-seven-red-58.vercel.app/",
      github: "https://github.com/satan7549/Dukan.in",
    },
    fashionSquare: {
      demo: "https://fashi0n-square.netlify.app/",
      github: "https://github.com/Avneesh002/Fashion-square",
    },
    skinStore: {
      demo: "https://skinsotre-clone-by-sattan.netlify.app/",
      github: "https://github.com/satan7549/Skin_Store_Clone",
    },
    rentomojo: {
      demo: "https://glittering-liger-3137f9.netlify.app/",
      github: "https://github.com/Pushpendra-1697/Rentomojo.com-clone",
    },
  },
};

export const navigationLinks = [
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

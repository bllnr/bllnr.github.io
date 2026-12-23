// Site-wide settings, available in every template as `site`.
export default {
  name: "Isabell Nordmark",
  url: "https://bllnr.github.io",
  favicon: "/assets/IN.png",
  year: new Date().getFullYear(),

  // Profile links on the homepage and contact page. An empty one is left out.
  github: "https://github.com/bllnr",
  linkedin: "https://linkedin.com/in/i-nordmark",

  // Links in the header. `button: true` draws the link as a button.
  nav: [
    // { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/", button: true },
  ],
};

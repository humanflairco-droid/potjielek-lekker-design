import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Potjielek-Lekker | Tabletop Mini Potjie Experiences",
    description:
      "Bring people together around the table with Potjielek-Lekker tabletop mini potjie setups, handcrafted cast-iron pots and custom steel stands.",
  },
  "/shop": {
    title: "Mini Potjie Sets & Accessories | Potjielek-Lekker",
    description:
      "Explore the Potjielek-Lekker tabletop mini potjie set, cast-iron pots, custom steel stands and individual accessories.",
  },
  "/recipes": {
    title: "Mini Potjie Recipes | Potjielek-Lekker",
    description:
      "Discover South African-inspired starters, mains and desserts made for individual cooking in a quarter-size tabletop potjie.",
  },
  "/about": {
    title: "Our Story | Potjielek-Lekker",
    description:
      "Get to know Potjielek-Lekker, a family-owned business creating handcrafted potjie experiences in Albertinia, Western Cape.",
  },
  "/contact": {
    title: "Contact Potjielek-Lekker | Orders & Enquiries",
    description:
      "Contact Potjielek-Lekker about tabletop mini potjie sets, custom orders and product enquiries. Call, email or WhatsApp us.",
  },
};

const setMetaContent = (selector: string, attribute: string, value: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    const [key, keyValue] = selector.match(/\[(name|property)="([^"]+)"\]/)?.slice(1) ?? [];
    if (key && keyValue) element.setAttribute(key, keyValue);
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
};

const PageMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? pageMetadata["/"];

    document.title = metadata.title;
    setMetaContent('meta[name="description"]', "content", metadata.description);
    setMetaContent('meta[property="og:title"]', "content", metadata.title);
    setMetaContent('meta[property="og:description"]', "content", metadata.description);
    setMetaContent('meta[name="twitter:title"]', "content", metadata.title);
    setMetaContent('meta[name="twitter:description"]', "content", metadata.description);
  }, [pathname]);

  return null;
};

export default PageMetadata;

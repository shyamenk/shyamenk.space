export const SITE_URL = "https://www.shyamenk.space";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Serialise JSON-LD for a <script> tag; escaping "<" stops a string from closing the tag early. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

export const person = {
  "@type": "Person",
  name: "Shyam Kumar V M",
  url: SITE_URL,
  jobTitle: "Cloud & Backend Engineer",
  image: absoluteUrl("/images/me.jpeg"),
  sameAs: ["https://www.linkedin.com/in/shyamenk", "https://x.com/shyamenk07", "https://github.com/shyamenk"],
};

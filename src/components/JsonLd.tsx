import { projectsData } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { SITE_URL, SITE_NAME, JOB_TITLE, SITE_DESCRIPTION, SOCIAL_PROFILES, LOCALITY, COUNTRY } from "@/lib/site";

const PERSON_ID = `${SITE_URL}/#person`;

function buildGraph() {
  const liveProjects = projectsData.filter((p) => p.links.website && p.status === "live");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        alternateName: "Νίκος Λευκάκης",
        url: SITE_URL,
        image: `${SITE_URL}/assets/profile.webp`,
        jobTitle: JOB_TITLE,
        description: SITE_DESCRIPTION,
        address: { "@type": "PostalAddress", addressLocality: LOCALITY, addressCountry: COUNTRY },
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Crete" },
        knowsAbout: skillGroups.flat(),
        knowsLanguage: ["el", "en"],
        sameAs: SOCIAL_PROFILES,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: ["en", "el"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: `${SITE_NAME} | ${JOB_TITLE}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Selected projects",
        itemListElement: liveProjects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.title,
            description: p.description,
            url: p.links.website,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            author: { "@id": PERSON_ID },
          },
        })),
      },
    ],
  };
}

export default function JsonLd() {
  // "<" is escaped so no field can close the script tag early.
  const json = JSON.stringify(buildGraph()).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

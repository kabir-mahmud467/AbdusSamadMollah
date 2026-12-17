import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { campaign, contact, heroPortrait } from "@/data/election";

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;
const pageId = `${SITE_URL}/#webpage`;
const portraitUrl = `${SITE_URL}${heroPortrait.src}`;

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const personNode = {
  "@type": "Person",
  "@id": personId,
  name: campaign.candidateName,
  alternateName: [campaign.candidateNameEn, "আব্দুস সামাদ মোল্লা"],
  url: `${SITE_URL}/`,
  image: {
    "@type": "ImageObject",
    url: portraitUrl,
    width: heroPortrait.width,
    height: heroPortrait.height,
    caption: heroPortrait.alt,
  },
  jobTitle: campaign.role,
  description:
    "কায়েতপাড়া ইউনিয়ন পরিষদের চেয়ারম্যান পদপ্রার্থী। সততা, জবাবদিহি ও সেবার প্রত্যয়ে জনগণের পাশে থাকার অঙ্গীকার।",
  nationality: {
    "@type": "Country",
    name: "বাংলাদেশ",
  },
  affiliation: {
    "@type": "Organization",
    name: campaign.partyName,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "কায়েতপাড়া ইউনিয়ন",
    addressRegion: "ঢাকা বিভাগ",
    addressCountry: "BD",
  },
  knowsAbout: [
    "স্থানীয় নির্বাচন",
    "ইউনিয়ন পরিষদ",
    "কায়েতপাড়া ইউনিয়ন",
    "জনসেবা",
    "উন্নয়ন",
  ],
  sameAs: [contact.facebook],
  email: contact.email,
  telephone: contact.phoneSchema,
} as const;

/** হোম পেজের কাঠামোগত তথ্য: ওয়েবসাইট, প্রোফাইল পেজ ও প্রার্থীর পরিচিতি */
export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "bn-BD",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "bn-BD",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: portraitUrl,
          width: heroPortrait.width,
          height: heroPortrait.height,
          caption: heroPortrait.alt,
        },
      },
      personNode,
    ],
  };

  return <JsonLd data={jsonLd} />;
}

const contactPointId = `${SITE_URL}/contact/#contactpoint`;

/** যোগাযোগ পেজের কাঠামোগত তথ্য: ফোন, ইমেইল ও ফেসবুক পেজ */
export function ContactStructuredData() {
  const contactPageId = `${SITE_URL}/contact/#webpage`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": contactPageId,
        url: `${SITE_URL}/contact/`,
        name: `যোগাযোগ | ${SITE_NAME}`,
        inLanguage: "bn-BD",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": contactPointId },
      },
      {
        "@type": "ContactPoint",
        "@id": contactPointId,
        telephone: contact.phoneSchema,
        email: contact.email,
        contactType: "campaign",
        areaServed: {
          "@type": "AdministrativeArea",
          name: "কায়েতপাড়া ইউনিয়ন",
        },
        availableLanguage: ["bn", "en"],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: "bn-BD",
      },
      personNode,
    ],
  };

  return <JsonLd data={jsonLd} />;
}

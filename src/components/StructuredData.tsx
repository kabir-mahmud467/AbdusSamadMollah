import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { campaign, faqs, heroPortrait } from "@/data/election";

/**
 * সার্চ ইঞ্জিনের জন্য কাঠামোগত তথ্য (JSON-LD)।
 * Google এই তথ্য দিয়ে প্রার্থীর নাম, পদ, এলাকা ও প্রশ্নোত্তর বুঝতে পারে।
 */
export default function StructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${SITE_URL}/#webpage`;
  const portraitUrl = `${SITE_URL}${heroPortrait.src}`;

  const graph: Record<string, unknown>[] = [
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
    {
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
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      isPartOf: { "@id": pageId },
      inLanguage: "bn-BD",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

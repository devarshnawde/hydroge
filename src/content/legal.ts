/**
 * DRAFT legal text for review by Sarovar's legal counsel before launch.
 * It describes how this website actually behaves today.
 */
export const legalPages: { slug: string; title: string; summary: string; sections: { heading: string; body: string }[] }[] = [
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    summary: "What we collect through this website, why, and how to reach us about it.",
    sections: [
      { heading: "What we collect", body: "When you send an enquiry we collect the details you enter: name, mobile number, email, organisation, state, district and your message, plus the enquiry type and the page you sent it from." },
      { heading: "Why we collect it", body: "Only to respond to your enquiry — to call you back, send a quotation or documents, arrange a sample or trial, or review a partnership application." },
      { heading: "Who sees it", body: "Sarovar Nutrifert & Bio Organic Pvt. Ltd. staff and the service provider that receives enquiries on our behalf. We do not sell your details." },
      { heading: "How long we keep it", body: "For as long as needed to handle your enquiry and any resulting business, and as required by law." },
      { heading: "Your choices", body: "You can ask us to correct or delete your details at any time through the contact page, in line with India's Digital Personal Data Protection Act, 2023." },
      { heading: "Tracking", body: "This website does not set advertising or analytics cookies. See the cookie policy." },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & conditions",
    summary: "The terms for using this website and its information.",
    sections: [
      { heading: "Use of information", body: "Content on this site is provided for general information about Sarovar products and super absorbent polymers. It does not form a contract or a specification." },
      { heading: "Orders", body: "Prices, specifications and supply terms are confirmed only in a written quotation or order acknowledgement from Sarovar." },
      { heading: "Intellectual property", body: "Text, illustrations and the Sarovar Hydrogel name and mark belong to Sarovar Nutrifert & Bio Organic Pvt. Ltd. unless stated otherwise." },
      { heading: "Governing law", body: "These terms are governed by the laws of India, with courts at Nashik, Maharashtra having jurisdiction." },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    summary: "This site uses no tracking cookies. A language cookie is set only if you choose Hindi or Marathi.",
    sections: [
      { heading: "Cookies we use", body: "None for tracking or advertising. The site works without cookies in English." },
      { heading: "Embedded videos", body: "Videos load from youtube-nocookie.com only after you press play. YouTube may then set its own cookies under its privacy policy." },
      { heading: "Language translation", body: "If you choose Hindi or Marathi, the page is translated automatically by Google Website Translate. Google receives the page text and sets a 'googtrans' cookie that remembers your language. Choosing English removes it." },
      { heading: "Changes", body: "If analytics are added in future, this page will be updated and consent will be requested first." },
    ],
  },
  {
    slug: "product-disclaimer",
    title: "Product disclaimer",
    summary: "How to read specifications, dosage guidance and results on this site.",
    sections: [
      { heading: "Indicative values", body: "Specification ranges on product pages are typical for each polymer class. The Technical Data Sheet for your grade and the Certificate of Analysis for your batch take precedence." },
      { heading: "Dosage guidance", body: "Calculator results and crop rates are starting points. Results depend on soil, water quality, climate, crop stage and application method. Confirm with Sarovar's agronomy team." },
      { heading: "No guarantee of yield", body: "Hydrogel is a water-management aid. It does not replace irrigation, nutrition or crop protection, and no specific yield increase is promised." },
      { heading: "Safe handling", body: "Read the Safety Data Sheet before use. Keep products away from children and animals, and do not eat gel from cold packs." },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}

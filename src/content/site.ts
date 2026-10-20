/**
 * Company facts as stated in the client brief. Phone and email were supplied by
 * the client on 2026-10-20; the street address is still to be confirmed.
 */
export const site = {
  brand: "Sarovar Hydrogel",
  legalName: "Sarovar Nutrifert & Bio Organic Pvt. Ltd.",
  group: "Sarovar Agro Group",
  city: "Nashik",
  state: "Maharashtra",
  since: 2016,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.sarovarhydrogel.example",
  contact: {
    phone: "+91 87886 05414",
    email: "sarovarnutrifert@gmail.com",
    whatsapp: "918788605414",
    address: "",
  },
  description:
    "Super absorbent polymers and agricultural hydrogel from Nashik — product selection, dosage guidance, technical documents and dealer enquiries.",
};

export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "";

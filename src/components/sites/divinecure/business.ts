// Business details shown across the site. Fill these in later — empty values are hidden
// (or shown blank in the "facts" grid) so nothing from the original company is displayed.

export const business = {
  name: "Cure Nest Global",
  /** Short line under the name in the header, e.g. "Mumbai, Maharashtra". */
  location: "",
  gstNo: "09AAUFC7922P1ZG",
  gstRegistrationDate: "25-03-2025",
  importExportCode: "",
  natureOfBusiness: "Partnership",
  employees: "",
  legalStatus: "Partnership",
  annualTurnover: "",
  /** Contact person, e.g. "Jane Doe (DIRECTOR)". */
  contactPerson: "Sajal (CEO)",
  /** Address lines shown in the Contact Us block. */
  addressLines: [] as string[],
  /** Google Maps link for "Get Directions". */
  mapsUrl: "",
  /** Phone number, digits only, e.g. "09876543210". */
  phone: "9773783934",
  /** All phone numbers shown in the Contact Us block. */
  phones: [
    { display: "+91 97737 83934", tel: "+919773783934" },
    { display: "+91 98709 39377", tel: "+919870939377" },
  ],
  /** Email addresses shown in the Contact Us block. */
  emails: ["curenestglobal@gmail.com", "Enquirycurenestglobal@gmail.com"],
  /** Website used in the share links (Facebook / LinkedIn / X). */
  siteUrl: "https://curenestglobal.vercel.app/",
};

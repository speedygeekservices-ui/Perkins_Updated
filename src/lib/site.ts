export const SITE = {
  name: "The Perkins Agency",
  legalName: "The Perkins Agency AZ",
  domain: "https://www.theperkinsagencyaz.com",
  phoneDisplay: "(602) 529-4878",
  phoneHref: "tel:+16025294878",
  phoneIntl: "+1-602-529-4878",
  email: "Office@ThePerkinsAgencyAZ.com",
  googleBusinessProfile: "https://www.google.com/maps/search/?api=1&query=The%20Perkins%20Agency%2C%205235%20S%20Kyrene%20Rd%20Suite%20215%2C%20Tempe%2C%20AZ%2085283",
  address: {
    street: "5235 S Kyrene Rd, Suite 215",
    city: "Tempe",
    region: "AZ",
    postalCode: "85283",
    country: "US",
  },
  serviceAreas: ["Tempe, Arizona", "Chandler, Arizona", "Mesa, Arizona", "Gilbert, Arizona", "Phoenix, Arizona", "Scottsdale, Arizona", "Queen Creek, Arizona", "Ahwatukee, Arizona", "Washington", "Oregon", "California", "Colorado", "Nevada", "Texas", "Tennessee"],
  licensedStates: ["Arizona", "Washington", "Oregon", "California", "Colorado", "Nevada", "Texas", "Tennessee"],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home", testId: "HOME_LINK" },
  { href: "/commercial", label: "Commercial", testId: "COMMERCIAL_LINK" },
  { href: "/personal", label: "Personal", testId: "PERSONAL_LINK" },
  { href: "/life", label: "Life", testId: "LIFE_LINK" },
  { href: "/medical", label: "Health", testId: "MEDICAL_LINK" },
  { href: "/blog", label: "Blog", testId: "BLOG_LINK" },
  { href: "/contact", label: "Contact", testId: "CONTACT_LINK" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Commercial Insurance", href: "/commercial" },
  { label: "Personal Insurance", href: "/personal" },
  { label: "Life Insurance", href: "/life" },
  { label: "Health & Benefits", href: "/medical" },
  { label: "Insurance Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "Disclosures & Terms", href: "/disclosures" },
] as const;

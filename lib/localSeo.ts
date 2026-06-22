import { GOOGLE_BUSINESS_PROFILE_URL, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Off-site local SEO targets for GBP optimization, citations, and backlinks.
 * Review and act on these quarterly alongside Google Search Console data.
 */
export const LOCAL_SEO_CHECKLIST = [
  {
    id: "gbp",
    title: "Google Business Profile",
    url: GOOGLE_BUSINESS_PROFILE_URL,
    actions: [
      "Primary category: Painter",
      "Add services: House Painting, Interior Painting, Exterior Painting, Cabinet Refinishing",
      "Post weekly project photos with Park City location",
      "Respond to all reviews within 48 hours",
    ],
  },
  {
    id: "reviews",
    title: "Review generation",
    url: `${SITE_URL}/reviews`,
    actions: [
      "Request reviews after completed Park City projects",
      "Share Google review link with satisfied clients",
      "Feature named testimonials on the homepage",
    ],
  },
  {
    id: "chamber",
    title: "Summit County Chamber of Commerce",
    url: "https://www.chamberofcommerce.com/business-directory/utah/park-city/painter/11792947-rl-peek-painting",
    actions: ["Keep NAP consistent", "Link to house painting Park City page"],
  },
  {
    id: "houzz",
    title: "Houzz project profiles",
    url: "https://www.houzz.com/pro/jonas-peek/rl-peek-painting",
    actions: [
      "Tag projects with Park City, UT location",
      "Upload before/after photos with keyword-rich captions",
    ],
  },
  {
    id: "press",
    title: "Local press and builder partnerships",
    url: "https://www.parkrecord.com",
    actions: [
      "Pursue Park Record / Park City's Best features",
      "Request testimonials from general contractors and property managers",
    ],
  },
] as const;

export const NAP_CONSISTENCY = {
  name: SITE_NAME,
  street: "1950 Woodbine Way #3",
  city: "Park City",
  region: "UT",
  postalCode: "84060",
  phone: "435-649-0158",
  url: SITE_URL,
} as const;

/** The switch: true puts Academics in the menu, the sitemap and Google. */
export const showAcademics = false;

/** Link to your academic resume (Google Drive or similar). Empty hides the button. */
export const academicResume = "";

export type AcademicItem = {
  title: string;
  text?: string;
  /** Small line under the title: course, issuer or date. */
  note?: string;
  /** File name of an image in client/assets/academics/. */
  image?: string;
  link?: string;
};

/*
 * Newest first. A section with nothing in it stays off the page.
 * Copy this into any list below and fill it in:
 * {
 *   title: "Office network in Packet Tracer",
 *   text: "Three departments on separate VLANs, with routing between them.",
 *   note: "Computer Networks, Spring 2027",
 *   image: "office-network.png",
 *   link: "https://github.com/...",
 * },
 */
const projects: AcademicItem[] = [];
const certificates: AcademicItem[] = [];
const applications: AcademicItem[] = [];

export const academicSections = [
  { title: "Network projects", items: projects },
  { title: "Certificates", items: certificates },
  { title: "Applications", items: applications },
].filter((s) => s.items.length > 0);

export const schools = [
  {
    place: "Southeast University",
    role: "BSc in Computer Science and Engineering",
    period: "Jul 2023 to now",
  },
  {
    place: "Dr. Mahbubur Rahman Mollah College",
    role: "Higher Secondary Certificate",
    period: "Apr 2019 to Aug 2021",
  },
  {
    place: "Shamsul Hoque Khan School & College",
    role: "Secondary School Certificate",
    period: "Jan 2017 to Mar 2019",
  },
];

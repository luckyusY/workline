// Demo data for Workline. All organisations below are fictional.
// Usage:  npm run seed         (adds demo listings)
//         npm run seed:clear   (removes every demo listing)
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI missing. Run with: node --env-file=.env.local scripts/seed.mjs");
  process.exit(1);
}

const opts = { strict: false, timestamps: true };
const Job = mongoose.models.Job || mongoose.model("Job", new mongoose.Schema({}, opts));
const Scholarship = mongoose.models.Scholarship || mongoose.model("Scholarship", new mongoose.Schema({}, opts));

const DEMO = /-demo$/;
const inDays = (n) => new Date(Date.now() + n * 86_400_000);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-demo";

const jobs = [
  ["Junior Software Developer", "Inzira Digital", "Kigali", "Full-time", "Information Technology", "Entry level", "RWF 500,000 – 700,000 / month", 21, true],
  ["Accountant", "Umucyo Microfinance", "Huye", "Full-time", "Finance & Accounting", "Mid level", "", 14, false],
  ["Registered Nurse", "Isange Community Clinic", "Musanze", "Full-time", "Health & Medical", "Mid level", "", 10, false],
  ["Marketing Intern", "Kivu Coffee Roasters", "Rubavu", "Internship", "Sales & Marketing", "Entry level", "Stipend provided", 7, true],
  ["Project Officer – Youth Employment", "Imbere Youth Initiative", "Kigali", "Contract", "NGO & Development", "Mid level", "", 18, false],
  ["Agronomist", "Green Hills Agri Co.", "Nyagatare", "Full-time", "Agriculture", "Mid level", "Negotiable", 25, false],
  ["Front Office Supervisor", "Lake View Lodge Karongi", "Karongi", "Full-time", "Hospitality & Tourism", "Senior level", "", 12, false],
  ["Data Analyst (Remote)", "Ikirere Analytics", "Remote", "Remote", "Information Technology", "Mid level", "USD 900 – 1,300 / month", 30, true],
  ["Primary School Teacher – Mathematics", "Ubumenyi Academy", "Muhanga", "Full-time", "Education & Training", "Entry level", "", 9, false],
  ["Site Engineer", "Ingoro Builders Ltd", "Kicukiro", "Contract", "Engineering & Construction", "Senior level", "", 16, false],
  ["Logistics Coordinator", "Akagera Freight Services", "Rwamagana", "Full-time", "Logistics & Transport", "Mid level", "", 20, false],
  ["Administrative Assistant", "Nyabarongo Legal Partners", "Nyarugenge", "Part-time", "Administration", "Entry level", "RWF 300,000 / month", 6, false],
].map(([title, company, location, type, category, experience, salary, days, featured]) => ({
  title,
  slug: slug(`${title} ${company}`),
  company,
  companyLogo: "",
  location,
  type,
  category,
  experience,
  salary,
  description: `${company} is looking for a motivated ${title} to join our growing team in ${location}.\n\nYou will work closely with colleagues across the organisation, take ownership of day-to-day tasks and help us serve our clients and communities better.\n\nKey responsibilities:\n• Plan and deliver your work to agreed standards and timelines\n• Report progress clearly to your supervisor\n• Contribute ideas to improve how the team works`,
  requirements: `• Relevant diploma or degree\n• Good communication in English and Kinyarwanda (French is a plus)\n• Ability to work independently and as part of a team\n• ${experience === "Entry level" ? "Fresh graduates are encouraged to apply" : "At least 2 years of relevant experience"}`,
  howToApply: "Send your CV and a short cover letter. Only shortlisted candidates will be contacted.",
  applyUrl: "",
  applyEmail: `careers@${company.toLowerCase().replace(/[^a-z]+/g, "")}.example.rw`,
  contactEmail: "",
  deadline: inDays(days),
  featured,
  status: "published",
}));

const scholarships = [
  ["Future Leaders Undergraduate Scholarship", "Kigali Institute of Applied Sciences", "Rwanda", "Undergraduate", "Fully funded", "STEM", 35, true],
  ["East Africa Masters in Public Health Fellowship", "Lakeside University", "Uganda", "Masters", "Fully funded", "Public Health", 28, true],
  ["Women in Tech Coding Bootcamp Grant", "Code Rwanda Hub", "Rwanda", "Short course", "Tuition only", "Software Development", 12, false],
  ["Global Climate PhD Studentship", "Nordic Centre for Climate Research", "Sweden", "PhD", "Fully funded", "Environmental Science", 60, false],
  ["TVET Excellence Bursary", "Rwanda Skills Fund (demo)", "Rwanda", "Diploma / TVET", "Partially funded", "Technical & Vocational", 20, false],
  ["Agribusiness Masters Scholarship", "Pan-African Agricultural College", "Kenya", "Masters", "Partially funded", "Agriculture & Agribusiness", 45, false],
].map(([title, provider, country, level, funding, fieldOfStudy, days, featured]) => ({
  title,
  slug: slug(title),
  provider,
  providerLogo: "",
  country,
  level,
  funding,
  fieldOfStudy,
  description: `The ${title} supports talented students from Rwanda to study ${fieldOfStudy} at ${provider}.\n\nSelected scholars join a community of peers and mentors, and are expected to contribute to their communities after graduation.`,
  eligibility: "• Rwandan citizen\n• Strong academic record\n• Demonstrated leadership or community involvement\n• Meets the admission requirements of the programme",
  benefits:
    funding === "Fully funded"
      ? "• Full tuition\n• Accommodation and meals\n• Return travel\n• Monthly stipend"
      : funding === "Tuition only"
        ? "• Full tuition for the programme"
        : "• Partial tuition support\n• Mentorship",
  applyUrl: "https://example.org/apply",
  deadline: inDays(days),
  featured,
  status: "published",
}));

await mongoose.connect(uri);
const removed = await Promise.all([Job.deleteMany({ slug: DEMO }), Scholarship.deleteMany({ slug: DEMO })]);
console.log(`Removed ${removed[0].deletedCount} demo jobs and ${removed[1].deletedCount} demo scholarships.`);

if (!process.argv.includes("--clear")) {
  await Job.insertMany(jobs);
  await Scholarship.insertMany(scholarships);
  console.log(`Inserted ${jobs.length} demo jobs and ${scholarships.length} demo scholarships.`);
}

// Make sure indexes from the app models exist (unique slug etc.).
await Promise.all([
  mongoose.connection.collection("jobs").createIndex({ slug: 1 }, { unique: true }),
  mongoose.connection.collection("scholarships").createIndex({ slug: 1 }, { unique: true }),
]);

await mongoose.disconnect();

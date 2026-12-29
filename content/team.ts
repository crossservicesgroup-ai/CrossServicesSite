/* ==========================================================================
   LEADERSHIP TEAM — shown on the About page.

   A person with no bio and no photo still renders correctly: they get their
   initials in a circle and just a name and title. Never put a company logo
   in a headshot slot.

   To add a headshot: drop the file into /public/images/team/ and set `photo`
   to its path, e.g. "/images/team/megan-griffith.jpg".
   ========================================================================== */

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  /** Path to the headshot, or null if we do not have one yet. */
  photo: string | null;
  /** Full bio, or null. A missing bio simply hides the "Read bio" control. */
  bio: string | null;
  /** True for the leads of a specific service division, shown in their own group. */
  isDivisionHead?: boolean;
};

export const team: TeamMember[] = [
  {
    id: "warren-cross-jr",
    name: "Warren Cross Jr.",
    title: "President and CEO",
    photo: "/images/team/warren-cross-jr.png",
    bio: "Warren founded Cross Services Group in 1989, after graduating from the University of Richmond, and serves as the President & CEO of the company. A classic serial entrepreneur, Warren loves the challenge of starting or acquiring businesses that have complimentary features.\n\nIn 2007, Warren developed Cross Courts Squash and Fitness Center. Cross Courts now boasts one of the most active Junior Programs in the country with over 175 juniors. Cross Courts also has a very active adult program. The Club has (4) International Squash Courts, Squash Professionals, Fitness facilities (Garage Gym), Yoga/Stretch Studio, Lounge area and well appointed Locker Rooms.\n\nBesides his service businesses, Warren is the owner of nine commercial buildings, totaling approximately 180,000 square feet, in various Natick Business Parks, Natick Center and Needham Center.\n\nWarren graduated from Belmont Hill School, University of Richmond and received his Executive MBA from Northeastern University. Warren lives in South Natick with his wife and they have three children. He and his wife also have three beautiful granddaughters, and a grandson.\n\nWarren is a Trustee at Tenacre Country Day School, where he is the Treasurer and Chairs the Finance Committee, a Trustee at Belmont Hill School, where he sits on the Facility Committee and Audit Committee, a Trustee at Babson College, where he is Chair of the Facilities Committee. He is a member of the Board of Advisors at Newton-Wellesley Hospital. Warren is a former Trustee at Dana Hall School and at Lynchburg College in Virginia.\n\nWarren enjoys spending time with his family, reading business books and working out. He also loves spending time at his homes in Jackson, NH and Osterville, MA.",
  },
  {
    id: "warren-cross-iii",
    name: "Warren Cross III",
    title: "Vice President",
    photo: "/images/team/warren-cross-iii.jpg",
    bio: "Warren Cross III joined Cross Services Group full-time in 2021 after previously working across several of the company’s service divisions, including car detailing, landscaping and irrigation, and carpentry and painting. This hands-on experience gave him a strong understanding of the company’s operations and the services it provides to its customers.\n\nAs Vice President, Warren manages the Landscaping and Irrigation Division and the Furies Cape Cod Cleaning and Linen Rental Division. He also helps oversee several of the company’s other service divisions, including Night Cleaning and House Cleaning, while working closely with leadership and field teams on day-to-day operations, staffing, training, and service delivery.\n\nGrowing up around a family-owned business gave Warren an early appreciation for entrepreneurship and the importance of strong customer relationships. He brings a hands-on approach to leadership and enjoys identifying opportunities to improve operations, develop employees, and contribute to the continued growth of Cross Services Group.\n\nWarren graduated from Babson College, where he developed a strong foundation in business and entrepreneurship. Outside of work, he enjoys staying active, playing sports, and spending time with his family.",
  },
  {
    id: "chris-mastrodicasa",
    name: "Chris Mastrodicasa",
    title: "Chief Financial Officer",
    photo: "/images/team/chris-mastrodicasa.png",
    bio: "Chris joined Cross Services Group in October of 2022. With a Business degree from Babson College, focusing on Accounting and Finance, Chris began an entrepreneurial career by joining a first-generation family manufacturing business. Before being named president of the business, Chris was responsible for managing the administrative and financial operations of the company. His involvement in the development of operational strategy, key performance indicators and processes lead to greater responsibilities. His outstanding time-management and organization along with excellent communication, and leadership skills advanced Chris to President of the manufacturing business within four years.\n\nChris is a problem solver with a critical thinker mindset. Working as a change agent he reinvented how the business operated over the course of 35 years by having great insight, inspiration, and influence on key employees, empowering, and supporting them with change implementation and continuous improvement.\n\nAfter the sale of what became a 60-year-old second-generation business Chris found an opportunity to assist another successful family operated company. Utilizing his expansive experience in all business operations Chris was able to bring greater stability to the administrative and financial operations of the company. During his tenure Chris assisted the company in the sale and transitioning of the business to a multimillion-dollar national organization. Working through the due diligence and transition plan Chris helped with the adaptation of new processes and systems.\n\nContributing to the growth and success of others, remaining open to new thoughts and ideas, staying hungry for knowledge, and engaging in the never-ending process of self-improvement brings Chris endless satisfaction.",
  },
  {
    id: "campbell-armstrong",
    name: "Campbell Armstrong",
    title: "Business Development and Real Estate Manager",
    photo: "/images/team/campbell-armstrong.png",
    bio: "Campbell joined Cross Services Group in July of 2015 after moving from his hometown Malvern, Pennsylvania. He is responsible for running the ‘New-View’ division, which provides customers with Window Cleaning, Power Washing and Gutter Cleaning services. Being one of the more tenured employees, Campbell provides his insight across many divisions and also oversees the fitness center, Cross Courts. In addition, Campbell has his real estate license and enjoys connecting tenants to Cross’s real estate portfolio and helping clients prepare and sell their home, as well as, supporting and educating them with the process of a new purchase.\n\nHe was previously an Analyst in Investment Manager Services for SEI Investments Company and worked as a Marketing Intern for software company, Scala Inc., while in college. Campbell graduated with a Bachelor of Arts from Lynchburg College and was a four-year member and team captain of the men’s lacrosse team.\n\nIn his free time, Campbell enjoys spending time with his wife and 4 kids, golfing, skiing, playing the guitar and building lifelong connections.",
  },
  {
    id: "megan-griffith",
    name: "Megan Griffith",
    title: "Customer Development Manager",
    photo: "/images/team/megan-griffith.png",
    bio: "Megan joined Cross Services Group in June of 2024 and oversees customer relations across each division. She serves as the primary point of contact for new leads and existing clients, cross promoting our services and optimizing customer retention, and aiding in marketing and strategy development for each division.\n\nMegan has her real estate license and was previously an engagement manager with The Concord Group, a real estate advisory firm in San Francisco where she developed strategic solutions and best use analysis across a broad range of real estate asset classes. She also currently runs a girls lacrosse club, called Trax Lacrosse, in the metro west area.\n\nMegan graduated from Boston College with a BA in English, where she played lacrosse.\n\nIn her free time, Megan enjoys spending time with her family, traveling, skiing, exercise, tennis, paddle, hiking and coaching her kids in soccer and lacrosse."
  },
  {
    id: "grace-silva",
    name: "Grace Silva",
    title: "House Cleaning",
    photo: "/images/team/grace-silva.png",
    bio: "Grace joined Cross Services Group in January of 2020 and manages the residential house cleaning division.\n\nOriginally from São Paulo, Brazil, Grace has an extensive educational background, graduating from College Progresso (2002) in Tech Turismo & Hotelaria and later a degree in Administration & Marketing from University Torricelli (2006). After many years working as an administrative assistant, she joined the public sector in 2008, adding a degree in Financial Management at the College Eniac (2012) and an MBA in Coaching for People Management at Unopar (2016) where she ultimately lead teams for major political campaigns, surrounding São Paulo-Brazil. Working as direct Secretary to the President of a political party and coordinator of political campaigns, she ended her career in Brazil as Director at the Sports Secretariat in Gru, Brazil.\n\nIn 2018, Grace moved to the USA and was able to use her past experiences to start a new form of work. She established a cleaning business for vacation homes, residences and offices and, in 2022, to further her academic curriculum, she added a professional license in house cleaning from ARCSI. Now at Cross Services, she continues to lead and loves working with all types of people.\n\nIn her free time, Grace enjoys spending time with her husband, traveling, seeing family and relaxing.",
    isDivisionHead: true,
  },
  {
    id: "marcio-de-arruda",
    name: "Marcio De Arruda",
    title: "Power Washing, Window Cleaning, Gutter Cleaning",
    photo: null, // [NEEDS INPUT] headshot
    bio: "Marcio De Arruda manages the Power Washing, Window Cleaning, and Gutter Cleaning Division at Cross Services Group. Having been with the company for many years, Marcio brings extensive experience, industry knowledge, and a thorough understanding of the services his division provides. His years of hands-on experience and familiarity with the business allow him to oversee daily operations and ensure projects are completed with care and attention to detail.\n\nMarcio takes pride in leading his team, delivering dependable service, and maintaining strong customer relationships. Through his experience and leadership, Marcio helps ensure the division continues to provide reliable, high-quality service to its customers.",
    isDivisionHead: true,
  },
  {
    id: "kevin-tiberi",
    name: "Kevin Tiberi",
    title: "Landscaping",
    photo: null, // [NEEDS INPUT] headshot
    bio: "Kevin Tiberi leads the Landscape Division at Cross Services Group, overseeing maintenance crews and ensuring properties receive consistent, high-quality care. He plays an important role in coordinating daily operations, managing crew schedules, and maintaining equipment to keep projects running efficiently. With a hands-on approach to leadership, Kevin focuses on making sure work is completed to company standards while keeping crews organized and well-equipped.\n\nKevin takes pride in overseeing the day-to-day operations of the division and ensuring customers receive dependable landscaping services throughout the season. His leadership and attention to detail help keep the Landscape Division operating smoothly and delivering quality results.",
    isDivisionHead: true,
  },
  {
    id: "brian-rothwell",
    name: "Brian Rothwell",
    title: "Technology",
    photo: "/images/team/brian-rothwell.webp",
    bio: "Brian Rothwell works in the Technology Service Division at Cross Services Group, where he provides technology solutions for both residential and commercial clients. His work includes audio and video systems, network cameras, data networking, hosted phone systems, video conferencing solutions, and technology consulting.\n\nBrian works on both new installations and existing systems, often troubleshooting equipment installed by others, identifying underlying issues, and helping make systems more reliable and easier to use. He brings a practical, solutions-focused approach to each project and works closely with customers to ensure their technology is properly integrated and suited to their needs.\n\nIn addition to his client-facing work, Brian supports technology needs across Cross Services Group, helping ensure systems, equipment, and day-to-day technical operations run smoothly. He assists employees with troubleshooting, supports technology-related projects and improvements, and helps maintain reliable systems across the organization.\n\nBrian attended Providence College. Outside of work, he enjoys spending time with his wife and 2 boys, attending and watching Patriots, Red Sox and Celtics games.",
    isDivisionHead: true,
  },
  {
    id: "eddie-varmente",
    name: "Eddie Varmente",
    title: "Irrigation",
    photo: null, // [NEEDS INPUT] headshot
    bio: "Eddie Varmente leads the Irrigation Division at Cross Services Group, bringing extensive hands-on experience and industry knowledge to the team. With years of experience in the field, Eddie has developed a strong understanding of irrigation systems, installation, maintenance, troubleshooting, and seasonal services. His practical expertise and attention to detail help ensure every project is completed efficiently and to the highest standards.\n\nEddie takes pride in delivering dependable service and quality solutions, helping customers maintain reliable, well-functioning irrigation systems. His expertise and commitment to customer satisfaction make him an integral part of the Cross Services Group team.",
    isDivisionHead: true,
  },
  {
    id: "car-detailing-lead",
    name: "Car Detailing", // [NEEDS INPUT] real name
    title: "",
    photo: null, // [NEEDS INPUT] headshot
    bio: null,
    isDivisionHead: true,
  },
  {
    id: "abby-schlom",
    name: "Abby Schlom",
    title: "Executive Assistant",
    photo: "/images/team/abby-schlom.jpg",
    bio: "Abby Schlom serves as Executive Assistant to Warren Cross, Jr. at Cross Services Group, where she supports senior leadership and helps coordinate the company’s day-to-day administrative and operational priorities. She manages executive scheduling, assists with meetings and special projects, coordinates with internal teams and outside partners, and helps keep important initiatives organized and moving forward. With a background in executive support, office operations, communications, and project coordination, Abby brings a proactive and detail-oriented approach to her work.\n\nAbby graduated from Northeastern University with a Bachelor of Arts in Criminal Justice and a minor in Political Science. Outside of work, she enjoys spending time with family, gardening, her neighborhood book club, and her service dog, Annie."
  },
  {
    id: "michael-fair",
    name: "Michael Fair",
    title: "Business Development",
    photo: "/images/team/michael-fair.jpg",
    bio: "Michael Fair is a Business Development & Marketing Associate at Cross Services Group, where he plays a key role in developing new business opportunities, building customer relationships, and supporting marketing and operational initiatives across CSG’s divisions. He works closely with customers to connect them with the services that best meet their needs while identifying opportunities to improve efficiency and drive continued growth.\n\nMichael graduated from Stonehill College with a degree in Business Administration, a concentration in Management, and a minor in Entrepreneurship. Outside of work, he enjoys playing hockey and golf, spending time on Cape Cod, and being active with family and friends."
  },
  {
    id: "tina-boss",
    name: "Tina Boss",
    title: "Office Administrator",
    photo: "/images/team/tina-boss.jpg",
    bio: "Tina brings more than 40 years experience in office management, business operations and business ownership to her role at Cross Services Group. Her extensive experience has given her a strong understanding of operations, customer service, leadership, and the importance of building lasting relationships with customers.\n\nAs Office Administrator at Cross Services Group, Tina oversees daily office operations, coordinates scheduling and customer communications, and provides administrative support that helps promote efficiency and exceptional service. Known for her professionalism, organization, and problem-solving abilities, Tina is a trusted resource dedicated to ensuring a positive customer experience.\n\nTina earned a Bachelor of Arts in both Legal Studies and Social Science and holds a Paralegal Certificate from Webster University in St. Louis, Missouri. Outside of work, Tina enjoys spending time with her two children and granddaughter. She is an avid reader, enjoys music, gardening, swimming, tennis and walking."
  },
  {
    id: "chip-tarbell",
    name: "Chip Tarbell",
    title: "Vice President of Operations, Painting & Handyman, Property Management",
    photo: "/images/team/chip-tarbell.jpg",
    bio: "Chip joined Cross Services Group in July of 2018 and oversees many of the day-to-day projects within the organization. He graduated from St. Lawrence University with a BA in Economics in 1981, where he played Football & ran Track and Field. His career started with local commercial property owner, Haynes Management of Wellesley, running the landscape division of D.M. Bernardi for a number of years, as well as having project management responsibilities on the contracting side. He was Director of Facilities at the Belmont Hill School for 12 years, where he coached football and wrestling.\n\nChip lives in Wakefield with his wife and has two grown children and one grandchild. In his free time, he is an avid New England sports fan and enjoys time in Rockport, MA with his family and friends.",
    isDivisionHead: true,
  },
  {
    id: "carolyn-almonte",
    name: "Carolyn Almonte",
    title: "Furies Cape Cod Cleaning & Linen Services",
    photo: "/images/team/carolyn-almonte.jpg",
    bio: "Carolyn has been a valued member of the Furies team for many years, bringing extensive experience, dedication, and a hands-on approach to managing the company's cleaning services and linen rentals. Her knowledge of day-to-day operations and commitment to keeping everything running smoothly make her an important part of the team.\n\nWith her in-depth understanding of both services, Carolyn takes pride in ensuring customers receive reliable, high-quality service. Her experience, attention to detail, and commitment to customer satisfaction help ensure the cleaning and linen rental services continue to meet the needs of every client.",
    isDivisionHead: true,
  },
];

/** "Warren Cross Jr." -> "WC". Used for the initials circle. */
export function initialsOf(name: string): string {
  const parts = name
    .replace(/\b(Jr\.?|Sr\.?|II|III|IV)\b/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

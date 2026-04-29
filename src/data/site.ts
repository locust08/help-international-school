export const siteSettings = {
  brandName: "HELP International School",
  shortName: "HIS",
  tagline: "Life in All Its Fullness",
  productionUrl: "https://help-international-school.pages.dev",
  cmsUrl: "https://cms-help-international-school.pages.dev",
  email: "enquiry@kl.his.edu.my",
  phone: "+603-7809 7000",
  whatsapp: "https://wa.me/60166680549",
  address: "No. 2, Persiaran Cakerawala, Seksyen U4, Subang Bestari, 40150 Shah Alam, Selangor",
  officeHours: "Monday to Thursday, 8am to 4pm; Friday, 8am to 2pm; Saturday, 8am to 12pm",
  theme: {
    primary: "#662d91",
    secondary: "#2f855a",
    accent: "#f9c74f",
    background: "#f7efe7",
    text: "#1f2933",
    button: "#662d91",
  },
};

export const navigation = [
  { title: "About", href: "/about" },
  { title: "Curriculum", href: "/curriculum" },
  { title: "Campus", href: "/campus" },
  { title: "Admissions", href: "/admissions" },
  { title: "FAQ", href: "/faq" },
  { title: "Contact", href: "/contact" },
];

export const programs = [
  {
    title: "Preschool",
    image: "/images/preschool.webp",
    summary:
      "An enquiry-based and discovery-focused early years experience using the International Early Years Curriculum.",
    details: [
      "Low teacher-child ratio with a secure, nurturing environment.",
      "Learning covers social, emotional, language, literacy, mathematics, physical development, and expressive arts.",
      "Families follow learning through SeeSaw, parent meetings, and termly reports.",
    ],
  },
  {
    title: "Primary",
    image: "/images/primary.webp",
    summary:
      "A British Curriculum and International Primary Curriculum pathway designed around each child's strengths.",
    details: [
      "Interdisciplinary, enquiry-based IPC learning with academic, personal, and international goals.",
      "Singapore Mathematics, English, Science, STEM, languages, music, PE, digital citizenship, and financial literacy.",
      "Maximum 25 students per class.",
    ],
  },
  {
    title: "Secondary",
    image: "/images/secondary.webp",
    summary:
      "A UK National Curriculum secondary pathway leading to IGCSE options through Cambridge, Pearson Edexcel, Oxford AQA, and AQA.",
    details: [
      "Lower Secondary builds breadth before IGCSE subject choices.",
      "Upper Secondary develops knowledge, communication, critical thinking, and global citizenship.",
      "More than 20 IGCSE subjects are available.",
    ],
  },
  {
    title: "Sixth Form",
    image: "/images/sixth-form.webp",
    summary:
      "Cambridge A-Level study with a leadership programme and scholarship opportunities for outstanding students.",
    details: [
      "Students take a minimum of three and maximum of four subjects.",
      "Options include Mathematics, Further Mathematics, sciences, Business, Economics, English Literature, Psychology, Sociology, Art and Design, Design Technology, and Computer Science.",
      "Founders' Awards recognise dedication, resilience, and achievements across the HIS Masteries.",
    ],
  },
];

export const pages = [
  {
    slug: "home",
    path: "/",
    title: "HELP International School",
    description:
      "A top international school in Shah Alam, Selangor offering Preschool, Primary, Secondary, and Cambridge A-Level education.",
    indexed: true,
    nav: false,
    hero: {
      eyebrow: "International school in Shah Alam, Selangor",
      heading: "A school that helps your child celebrate life in all its fullness",
      body:
        "HELP International School prepares students to live full and significant lives as global citizens through holistic education, joyful learning, experienced teachers, and a purpose-built campus.",
      primaryCta: { label: "Enquire now", href: "/contact" },
      secondaryCta: { label: "Explore curriculum", href: "/curriculum" },
      image: "/images/campus-hero.webp",
      imageAlt: "HELP International School purpose-built campus in Shah Alam",
    },
    sections: [
      {
        type: "text",
        kicker: "01",
        label: "Mission",
        heading: "Joyful learning with a global outlook",
        body:
          "School is about finding joy in everyday experiences. HIS provides quality education through experienced teachers and leaders who create an environment where learning is a pleasure. The campus and technology are purpose-built to inspire students and expand their minds.",
      },
      {
        type: "features",
        kicker: "02",
        label: "The HIS difference",
        heading: "A holistic model for the complete person",
        body: "The school's education model develops students across intellectual, physical, artistic, social, career, emotional, leadership, and spiritual and moral areas.",
        items: [
          { title: "British and international pathways", text: "From IEYC and IPC through IGCSE and Cambridge A-Level." },
          { title: "Personalised learning", text: "Individual strengths and needs sit at the core of learning and teaching." },
          { title: "Purpose-built campus", text: "Student-centred spaces, sports facilities, arts studios, labs, and a green courtyard." },
          { title: "Recognised community", text: "Accreditations and affiliations include IPC, Apple Distinguished School, FOBISIA, and more." },
        ],
      },
      {
        type: "programs",
        kicker: "03",
        label: "Curriculum",
        heading: "Education from Preschool to Sixth Form",
        body: "Each stage is designed to help students build confidence, character, academic strength, and international mindedness.",
      },
      {
        type: "stats",
        items: [
          { value: "1,400+", label: "Students" },
          { value: "150+", label: "Experienced teachers" },
          { value: "25", label: "Maximum primary class size" },
          { value: "4", label: "Learning stages" },
        ],
      },
      {
        type: "logos",
        kicker: "04",
        label: "Trust signals",
        heading: "Internationally accredited and connected",
        images: [
          { src: "/images/accredited.webp", alt: "Internationally accredited school" },
          { src: "/images/logo-ipc.webp", alt: "International Primary Curriculum logo" },
          { src: "/images/logo-apple.webp", alt: "Apple Distinguished School logo" },
          { src: "/images/logo-fobisia.webp", alt: "FOBISIA member logo" },
          { src: "/images/logo-tes.webp", alt: "TES awards logo" },
        ],
      },
      {
        type: "cta",
        heading: "Ready to learn more about HIS?",
        body: "Speak with the admissions team about year group availability, placement assessment, fees, and campus visits.",
        cta: { label: "Contact admissions", href: "/contact" },
      },
    ],
  },
  {
    slug: "about",
    path: "/about",
    title: "About HELP International School",
    description:
      "Learn about HELP International School's motto, mission, holistic education model, and purpose.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "About HIS",
      heading: "Life in All Its Fullness",
      body:
        "The school motto reflects the mission to help students live a life of significance and succeed as global citizens.",
      primaryCta: { label: "Explore curriculum", href: "/curriculum" },
      secondaryCta: { label: "Visit campus", href: "/campus" },
      image: "/images/joy-learning.webp",
      imageAlt: "Where students discover the joy of learning",
    },
    sections: [
      {
        type: "text",
        kicker: "01",
        label: "Purpose",
        heading: "Developing future-ready learners",
        body:
          "Within a rapidly changing world, HIS believes every student should develop the mindset and capacity for lifelong learning. The school combines academic growth with character, leadership, creativity, emotional resilience, physical development, and social responsibility.",
      },
      {
        type: "features",
        kicker: "02",
        label: "Masteries",
        heading: "Eight areas of development",
        body: "The Complete Person model guides learning beyond academics.",
        items: [
          { title: "Intellectual", text: "Curiosity, enquiry, evaluation, and reflection." },
          { title: "Physical", text: "Healthy, active lifestyles and a passion for sport." },
          { title: "Social", text: "Communication, collaboration, positive relationships, and diversity." },
          { title: "Leadership", text: "Moral purpose and positive influence over self and others." },
          { title: "Emotional", text: "Humility, resilience, and confidence through success and failure." },
          { title: "Spiritual and moral", text: "Compassion, integrity, respect, and community values." },
        ],
      },
    ],
  },
  {
    slug: "curriculum",
    path: "/curriculum",
    title: "Curriculum",
    description:
      "Explore the Preschool, Primary, Secondary, and Sixth Form curriculum pathways at HELP International School.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "Curriculum",
      heading: "International pathways from early years to A-Level",
      body:
        "HIS offers Preschool, Primary, Secondary, and Sixth Form learning grounded in recognised international curricula and a holistic education model.",
      primaryCta: { label: "Apply now", href: "/admissions" },
      secondaryCta: { label: "Ask admissions", href: "/contact" },
      image: "/images/primary.webp",
      imageAlt: "Primary students learning at HELP International School",
    },
    sections: [
      {
        type: "programs",
        kicker: "01",
        label: "Programmes",
        heading: "Find the right stage for your child",
        body: "Each programme keeps learning purposeful, internationally minded, and age-appropriate.",
      },
      {
        type: "cta",
        heading: "Need help choosing a year group?",
        body: "The admissions team can advise on age placement, assessment, class availability, and the next intake.",
        cta: { label: "Talk to admissions", href: "/contact" },
      },
    ],
  },
  {
    slug: "campus",
    path: "/campus",
    title: "Campus",
    description:
      "Explore HELP International School's purpose-built Shah Alam campus, learning spaces, facilities, and green courtyard.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "Campus",
      heading: "A purpose-built campus where students look forward to school",
      body:
        "Student-centred learning spaces, technology, playgrounds, sports facilities, arts spaces, and a green courtyard support learning and everyday school life.",
      primaryCta: { label: "Book an enquiry", href: "/contact" },
      secondaryCta: { label: "How to apply", href: "/admissions" },
      image: "/images/campus-courtyard.webp",
      imageAlt: "Green courtyard at HELP International School campus",
    },
    sections: [
      {
        type: "features",
        kicker: "01",
        label: "Facilities",
        heading: "Spaces for academics, arts, technology, and sport",
        body: "The campus was designed to excite and inspire children every day.",
        items: [
          { title: "Learning spaces", text: "Classrooms, student library, science labs, makerspace, and design and technology lab." },
          { title: "Creative arts", text: "Art studios, music rooms, dance studio, and performing arts theatre." },
          { title: "Sport and movement", text: "Multipurpose hall, gym, outdoor sport arena, playgrounds, and swimming pool." },
          { title: "Community life", text: "A green courtyard, alfresco canteen, student lockers, and parent-friendly drop-off areas." },
        ],
      },
    ],
  },
  {
    slug: "admissions",
    path: "/admissions",
    title: "Admissions",
    description:
      "Understand the HELP International School admissions process for new students and HELP alumni families.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "Admissions",
      heading: "A clear, child-centred admissions process",
      body:
        "Offers are made after the application, document submission, placement assessment, and review of year group availability and age appropriateness.",
      primaryCta: { label: "Start an enquiry", href: "/contact" },
      secondaryCta: { label: "Read FAQ", href: "/faq" },
      image: "/images/campus-hero.webp",
      imageAlt: "HELP International School entrance and campus exterior",
    },
    sections: [
      {
        type: "features",
        kicker: "01",
        label: "Process",
        heading: "Three steps to apply",
        body: "The original application process has been condensed into a simple parent-friendly flow.",
        items: [
          { title: "1. Submit application", text: "Complete the application form and submit required documents with the application fee." },
          { title: "2. Placement assessment", text: "The school schedules an assessment or interview for prospective students." },
          { title: "3. Confirm acceptance", text: "Successful applicants receive a Letter of Offer and confirm by paying registration fees within the stated timeline." },
        ],
      },
      {
        type: "cta",
        heading: "Admissions enquiries",
        body: "Call, WhatsApp, or send a message and the admissions team will guide the next step.",
        cta: { label: "Contact admissions", href: "/contact" },
      },
    ],
  },
  {
    slug: "faq",
    path: "/faq",
    title: "FAQ",
    description:
      "Frequently asked questions about enrolment, location, teachers, security, transport, school hours, fees, ESL, and class size.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "FAQ",
      heading: "Common questions from families",
      body:
        "Quick answers about enrolment, location, teachers, safety, transport, school hours, fees, English support, and class size.",
      primaryCta: { label: "Ask a question", href: "/contact" },
      secondaryCta: { label: "Admissions process", href: "/admissions" },
      image: "/images/campus-courtyard.webp",
      imageAlt: "Students and families at HELP International School campus",
    },
    sections: [
      {
        type: "faq",
        items: [
          { question: "When does enrolment begin?", answer: "The academic year begins in September. Enrolment for every year group except Year 11 begins in January, and families are encouraged to register early because spaces can be limited." },
          { question: "Where is HIS located?", answer: "The campus is in Subang Bestari, Shah Alam, conveniently placed between Kota Damansara, Subang Jaya, Sungai Buloh, and Shah Alam." },
          { question: "Who are the teaching staff?", answer: "Teachers and academic staff include qualified and experienced educators from the United Kingdom, Australia, Canada, the United States, and Malaysia." },
          { question: "What security measures are in place?", answer: "The school has 24-hour security guards, CCTV surveillance, and controlled access for authorised personnel and guests." },
          { question: "Is transport available?", answer: "HIS works with major van and bus companies that connect different parts of Klang Valley to the school." },
          { question: "Is there English language support?", answer: "Yes. HIS offers an English as a Second Language programme for students who need to develop fluency and competency in English." },
          { question: "What is the class size?", answer: "Classes are limited to a maximum of 25 students to support a healthy teacher-student ratio." },
        ],
      },
    ],
  },
  {
    slug: "contact",
    path: "/contact",
    title: "Contact",
    description:
      "Contact HELP International School admissions for enrolment, campus visits, programmes, and general enquiries.",
    indexed: true,
    nav: true,
    hero: {
      eyebrow: "Contact",
      heading: "Speak with HELP International School",
      body:
        "For admissions enquiries, contact the team by phone, WhatsApp, email, or the enquiry form.",
      primaryCta: { label: "WhatsApp admissions", href: siteSettings.whatsapp },
      secondaryCta: { label: "View admissions", href: "/admissions" },
      image: "/images/campus-hero.webp",
      imageAlt: "HELP International School campus building",
    },
    sections: [
      {
        type: "contact",
      },
    ],
  },
  {
    slug: "privacy-policy",
    path: "/privacy-policy",
    title: "Privacy Policy",
    description: "Privacy policy placeholder for the migrated HELP International School website.",
    indexed: true,
    nav: false,
    hero: {
      eyebrow: "Privacy",
      heading: "Privacy Policy",
      body:
        "This migrated page is prepared for review. Replace with the school's current approved privacy policy before final production launch.",
      primaryCta: { label: "Contact us", href: "/contact" },
      secondaryCta: { label: "Back home", href: "/" },
      image: "/images/campus-courtyard.webp",
      imageAlt: "HELP International School courtyard",
    },
    sections: [
      {
        type: "text",
        kicker: "01",
        label: "Review needed",
        heading: "Policy content to be approved",
        body:
          "The original site includes a privacy policy route. The final legal text should be supplied or reviewed by the school before launch.",
      },
    ],
  },
];

export const finalRoutes = pages.map(({ path, title, description, indexed, nav }) => ({
  path,
  title,
  description,
  indexed,
  nav,
}));

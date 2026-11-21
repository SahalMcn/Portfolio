interface ExperienceData {
  role: string;
  company: string;
  date: string;
  location: string;
  companyOverview?: string;
  techStack: string[];
  points: string[];
}

const experiences: ExperienceData[] = [
  {
    role: "Associate Software Engineer",
    company: "Lilac Infotech",
    date: "Feb 2026 – Present",
    location: "Calicut, Kerala, India",
    companyOverview: "Software company delivering Flutter mobile applications for international clients.",
    techStack: [
      "Flutter",
      "Dart",
      "BLoC",
      "DDD Architecture",
      "Pusher",
      "Agora RTC",
      "AZUL",
      "PayPal",
      "FCM",
      "Firebase Crashlytics",
    ],
    points: [
      "Build and maintain features across multiple production Flutter applications for international clients.",
      "Convert Figma designs into Flutter UI, integrate REST APIs and manage state with BLoC in a DDD-based codebase.",
      "Integrated Pusher for real-time events, Agora for audio/video calling, and AZUL and PayPal payment flows.",
      "Migrated push notifications from OneSignal to Firebase Cloud Messaging for a live app with 10K+ downloads.",
      "Refactored UI and business logic, diagnosed production exceptions with Firebase Crashlytics and improved runtime performance.",
      "Worked with team leads and backend engineers to deliver feature updates.",
    ],
  },
  {
    role: "Flutter Developer Intern",
    company: "Tomercon Developers",
    date: "Apr 2025 – Sep 2025",
    location: "Kerala, India",
    techStack: [
      "Flutter",
      "Dart",
      "Provider",
      "BLoC",
      "REST APIs",
      "Firebase Auth",
      "Cloud Firestore",
    ],
    points: [
      "Built modular Flutter screens, integrated REST APIs and implemented authentication with Firebase Auth and Cloud Firestore.",
      "Used Provider and BLoC while working with senior engineers on feature releases, performance tuning, and bug fixes.",
    ],
  },
  {
    role: "Flutter Developer Trainee",
    company: "Haris & Co. Academy (HACA)",
    date: "Jul 2024 – Dec 2024",
    location: "Calicut, Kerala",
    techStack: [
      "Flutter",
      "Dart",
      "CRUD Operations",
      "State Management",
      "UI Architecture",
    ],
    points: [
      "Completed an intensive six-month Flutter and Dart program covering core mobile architecture and application design.",
      "Delivered a Student Management System as the final capstone project covering CRUD operations, local/remote data handling, and state management.",
    ],
  },
];

function ExperienceItem({ exp }: { exp: ExperienceData }) {
  return (
    <div className="relative pl-8 md:pl-10 pb-12 last:pb-0">
      {/* Sleek Timeline Dot */}
      <div className="absolute left-[-5px] top-2 w-3 h-3 bg-accent-blue rounded-full shadow-[0_0_0_4px_var(--bg)] z-10" />

      <div className="space-y-3">
        {/* Header */}
        <div>
          <h3 className="font-display font-semibold text-xl md:text-2xl text-text">
            {exp.role} <span className="text-muted font-normal mx-1">—</span>{" "}
            <span className="text-accent-blue">{exp.company}</span>
          </h3>
          <div className="font-mono text-xs md:text-sm text-muted mt-1.5 tracking-wide uppercase flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{exp.date}</span>
            {exp.location && (
              <>
                <span>·</span>
                <span>{exp.location}</span>
              </>
            )}
          </div>
          {exp.companyOverview && (
            <p className="font-body text-xs sm:text-sm text-muted italic mt-1">
              {exp.companyOverview}
            </p>
          )}
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {exp.techStack.map((tech, i) => (
            <span
              key={i}
              className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-card border border-dot text-muted hover:text-accent-blue hover:border-accent-blue/40 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bullet Points */}
        <ul className="space-y-2.5 font-body text-muted leading-relaxed list-none pt-1">
          {exp.points.map((point, i) => (
            <li key={i} className="relative pl-5 text-sm md:text-base">
              <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-dot rounded-full" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-32 max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col md:flex-row gap-12 lg:gap-20"
    >
      <div className="md:w-1/4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-text sticky top-28">
          Experience
        </h2>
      </div>

      <div className="md:w-3/4 flex-1">
        <div className="relative border-l border-dot ml-2 md:ml-0">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}

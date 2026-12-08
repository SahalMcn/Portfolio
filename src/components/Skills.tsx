const categories = [
  {
    label: "// Languages & Frameworks",
    skills: ["Dart", "JavaScript", "HTML", "CSS", "Flutter", "Next.js"],
  },
  {
    label: "// Backend & Data",
    skills: [
      "REST APIs",
      "JSON",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Cloud Messaging (FCM)",
      "Supabase",
    ],
  },
  {
    label: "// Architecture & State",
    skills: [
      "BLoC",
      "Provider",
      "Riverpod",
      "Domain-Driven Design (DDD)",
      "Clean Architecture",
    ],
  },
  {
    label: "// Integrations & Payments",
    skills: [
      "Pusher (WebSockets)",
      "Agora SDK (Video & Audio)",
      "AZUL Gateway",
      "PayPal",
      "Razorpay",
    ],
  },
  {
    label: "// Testing, Troubleshooting & Support",
    skills: [
      "Flutter Unit Testing",
      "Patrol End-to-End Testing",
      "Production Debugging",
      "Root-Cause Analysis",
      "Firebase Crashlytics",
      "API Testing (Postman)",
    ],
  },
  {
    label: "// AI-Assisted Development",
    skills: [
      "Google Antigravity",
      "Claude & Codex in VS Code",
      "MCP (Figma & Postman)",
      "Rapid Prototyping",
    ],
  },
  {
    label: "// Mobile Features & Tools",
    skills: [
      "Localization (English LTR / Arabic RTL)",
      "Thermal Printer Integration",
      "Deep Linking",
      "Background Location Tracking",
      "PDF Generation/Sharing",
      "Git & GitHub",
      "GitHub Actions (CI/CD)",
      "VS Code & Android Studio",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-32 max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col md:flex-row gap-12 lg:gap-20"
    >
      <div className="md:w-1/4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-text sticky top-28">
          Skills
        </h2>
      </div>

      <div className="md:w-3/4 flex-1 space-y-10">
        {categories.map((category, index) => (
          <div key={index} className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-accent-blue font-semibold">
              {category.label}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, i) => (
                <div
                  key={i}
                  className="font-body text-sm text-text bg-card border border-dot px-3.5 py-1.5 rounded-lg hover:text-accent-blue hover:border-accent-blue/50 transition-colors cursor-default shadow-sm"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

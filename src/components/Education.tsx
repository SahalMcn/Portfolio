import { MapPin, CheckCircle2 } from "lucide-react";

export default function Education() {
  const languages = [
    { name: "English", level: "Fluent" },
    { name: "Malayalam", level: "Native" },
    { name: "Tamil", level: "Intermediate" },
    { name: "Hindi", level: "Basic" },
  ];

  return (
    <section
      id="education"
      className="scroll-mt-32 max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col md:flex-row gap-12 lg:gap-20"
    >
      <div className="md:w-1/4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-text sticky top-28">
          Education &amp; Details
        </h2>
      </div>

      <div className="md:w-3/4 flex-1 space-y-10">
        {/* Degree */}
        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="font-display font-semibold text-xl text-text">
              Bachelor of Commerce (B.Com) — Computer Applications
            </h3>
            <span className="font-mono text-xs text-muted">
              Aug 2020 – Jun 2024
            </span>
          </div>
          <p className="font-mono text-xs sm:text-sm text-accent-blue font-medium">
            University of Calicut · Kerala, India
          </p>
        </div>

        {/* Languages */}
        <div className="space-y-4 pt-6 border-t border-dot">
          <h4 className="font-display font-semibold text-lg text-text">
            Languages
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((lang, index) => (
              <span
                key={index}
                className="font-mono text-xs text-text border border-dot px-3 py-1.5 rounded-lg bg-card flex items-center gap-1.5"
              >
                <span className="font-medium text-accent-blue">{lang.name}</span>
                <span className="text-muted">({lang.level})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Additional Profile Highlights */}
        <div className="space-y-4 pt-6 border-t border-dot">
          <h4 className="font-display font-semibold text-lg text-text">
            Profile Details
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono text-muted">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-dot">
              <MapPin size={15} className="text-accent-blue shrink-0" />
              <span>Calicut, Kerala, India <strong className="text-text">(Open to Relocate)</strong></span>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-dot">
              <CheckCircle2 size={15} className="text-accent-blue shrink-0" />
              <span>References: <strong className="text-text">Available upon request</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

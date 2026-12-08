import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-32 max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col md:flex-row gap-12 lg:gap-20"
    >
      <div className="md:w-1/4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-text sticky top-28">
          About
        </h2>
      </div>

      <div className="md:w-3/4 space-y-12 flex-1">
        <div className="flex flex-col sm:flex-row gap-8 items-start">
          {/* Clean Portrait Card */}
          <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border border-dot bg-card shadow-sm shrink-0">
            <Image
              src="/profile.jpg"
              alt="Sahal Muhammed C N"
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 128px, 144px"
            />
          </div>

          <div className="space-y-5 font-body text-lg md:text-xl leading-relaxed text-muted max-w-2xl">
            <p>
              Software developer with over a year of experience (including an internship) shipping production
              mobile and full-stack applications for international clients in the Dominican Republic and Saudi Arabia.
            </p>
            <p>
              Strong in Flutter, Dart, REST APIs, Firebase, and Next.js/Supabase, with hands-on production support:
              debugging live issues, reading crash logs, and fixing payment and integration problems. Comfortable using
              AI-assisted development tools to deliver working features quickly and learn new stacks fast.
            </p>
            <p className="text-base text-muted/90">
              Currently based in Calicut, Kerala 673028, India. Open to relocating.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-8 border-t border-dot">
          <div className="space-y-2">
            <div className="font-display font-bold text-4xl md:text-5xl text-text">
              10K+
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted">
              App Downloads
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-display font-bold text-4xl md:text-5xl text-text">
              7+
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted">
              Apps &amp; Platforms Built
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-display font-bold text-3xl md:text-4xl text-text leading-tight">
              Calicut,
              <br />
              Kerala
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent-blue mt-2 font-medium">
              Open to Relocate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

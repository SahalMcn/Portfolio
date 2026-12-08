"use client";

import Link from "next/link";
import { ArrowLeft, Download, FileText, Printer, Mail, Phone, MapPin, Globe, Linkedin, Check } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function ResumePage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sahalmuhammedcn@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-bg text-text py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      {/* Top Navigation & Action Toolbar (Hidden in print) */}
      <div className="max-w-4xl mx-auto mb-8 print:hidden flex flex-col sm:flex-row items-center justify-between gap-4 bg-card border border-dot p-4 rounded-2xl shadow-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-accent-blue transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg border border-dot font-mono text-xs text-text hover:text-accent-blue hover:border-accent-blue/40 transition-colors"
            title="Print or Save as PDF"
          >
            <Printer size={14} />
            <span>Print</span>
          </button>

          <a
            href="/Sahal_Muhammed_IT_Software_Engineer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg border border-dot font-mono text-xs text-text hover:text-accent-blue hover:border-accent-blue/40 transition-colors"
            title="Open PDF in a new tab"
          >
            <FileText size={14} />
            <span>Open PDF</span>
          </a>

          <a
            href="/Sahal_Muhammed_IT_Software_Engineer.pdf"
            download="Sahal_Muhammed_IT_Software_Engineer.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent-blue text-white font-mono text-xs font-medium hover:bg-accent-blue/90 transition-colors shadow-sm"
            title="Download PDF version"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Main Resume Document Card */}
      <article className="max-w-4xl mx-auto bg-card border border-dot p-6 sm:p-10 md:p-12 rounded-2xl shadow-lg print:border-none print:shadow-none print:p-0 print:bg-white print:text-black">
        {/* Header */}
        <header className="border-b-2 border-accent-blue pb-6 mb-8 print:border-b-2 print:border-blue-600 print:pb-4 print:mb-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-text print:text-gray-900 tracking-tight">
                Sahal Muhammed C N
              </h1>
              <p className="font-mono text-base sm:text-lg text-accent-blue font-semibold mt-1 print:text-blue-600">
                Software Engineer | Full-Stack &amp; Mobile Developer | Technical Support
              </p>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/30 text-accent-blue text-xs font-mono self-start print:hidden">
              <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
              <span>Available for Hire · Open to Relocate</span>
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-4 mt-5 text-xs sm:text-sm font-mono text-muted print:text-gray-700">
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-accent-blue print:text-blue-600 shrink-0" />
              <a href="tel:+918592020391" className="hover:text-text transition-colors">
                +91 8592020391
              </a>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={14} className="text-accent-blue print:text-blue-600 shrink-0" />
              <a href="mailto:sahalmuhammedcn@gmail.com" className="hover:text-text transition-colors">
                sahalmuhammedcn@gmail.com
              </a>
              <button
                onClick={handleCopyEmail}
                className="print:hidden text-xs text-muted hover:text-accent-blue ml-1"
                title="Copy email"
              >
                {copied ? <Check size={12} className="text-accent-blue" /> : "copy"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-accent-blue print:text-blue-600 shrink-0" />
              <span>Calicut, Kerala 673028, India (Open to Relocate)</span>
            </div>

            <div className="flex items-center gap-2">
              <Globe size={14} className="text-accent-blue print:text-blue-600 shrink-0" />
              <a
                href="https://sahaldeveloper.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="hover:text-text transition-colors"
              >
                sahaldeveloper.vercel.app
              </a>
            </div>

            <div className="flex items-center gap-2 sm:col-span-2">
              <Linkedin size={14} className="text-accent-blue print:text-blue-600 shrink-0" />
              <a
                href="https://linkedin.com/in/sahalmuhammedcn"
                target="_blank"
                rel="noreferrer"
                className="hover:text-text transition-colors"
              >
                linkedin.com/in/sahalmuhammedcn
              </a>
            </div>
          </div>
        </header>

        {/* Profile Summary */}
        <section className="mb-8 print:mb-6">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-3">
            Profile Summary
          </h2>
          <p className="font-body text-sm sm:text-base text-muted print:text-gray-800 leading-relaxed text-justify">
            Software developer with over a year of experience (including an internship) shipping production mobile and
            full-stack applications for international clients in the Dominican Republic and Saudi Arabia. Strong in
            Flutter, Dart, REST APIs, Firebase and Next.js/Supabase, with hands-on production support: debugging live
            issues, reading crash logs, and fixing payment and integration problems. Comfortable using AI-assisted
            development tools to deliver working features quickly and learn new stacks fast.
          </p>
          <p className="font-body text-sm sm:text-base text-muted print:text-gray-800 leading-relaxed mt-2">
            Currently based in Calicut, Kerala. Open to relocating.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-8 print:mb-6">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-4">
            Work Experience
          </h2>

          <div className="space-y-6">
            {/* Lilac Infotech */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-text print:text-gray-900">
                    Associate Software Engineer
                  </h3>
                  <div className="font-mono text-xs sm:text-sm text-accent-blue font-semibold print:text-blue-700">
                    Lilac Infotech | Calicut, Kerala, India
                  </div>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600 whitespace-nowrap">
                  Feb 2026 – Present
                </span>
              </div>
              <p className="font-body text-xs sm:text-sm text-muted print:text-gray-600 italic">
                Software company delivering mobile applications for international clients.
              </p>
              <ul className="list-disc list-outside pl-4 space-y-1.5 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Assigned ownership of individual client apps, taking over codebases from previous developers and continuing feature work, fixes and releases.</li>
                <li>Convert Figma designs into Flutter UI, integrate REST APIs and manage state with BLoC in a DDD-based codebase.</li>
                <li>Integrated Pusher for real-time events, Agora for audio/video calling, and AZUL and PayPal payment flows.</li>
                <li>Migrated push notifications from OneSignal to Firebase Cloud Messaging for a live app with 10K+ downloads.</li>
                <li>Diagnosed production exceptions with Firebase Crashlytics, fixed bugs, refactored UI and business logic, and improved runtime performance.</li>
                <li>Worked with team leads and backend engineers to deliver feature updates and resolve application issues.</li>
              </ul>
            </div>

            {/* Tomercon Developers */}
            <div className="space-y-2 pt-3 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-text print:text-gray-900">
                    Flutter Developer Intern
                  </h3>
                  <div className="font-mono text-xs sm:text-sm text-accent-blue font-semibold print:text-blue-700">
                    Tomercon Developers | Calicut, Kerala, India
                  </div>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600 whitespace-nowrap">
                  Apr 2025 – Sep 2025
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1.5 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Built modular Flutter screens, integrated REST APIs and implemented authentication with Firebase Auth and Cloud Firestore.</li>
                <li>Used Provider and BLoC while working with senior engineers on feature releases and bug fixes.</li>
              </ul>
            </div>

            {/* Haris & Co. Academy */}
            <div className="space-y-2 pt-3 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-text print:text-gray-900">
                    Flutter Developer Trainee
                  </h3>
                  <div className="font-mono text-xs sm:text-sm text-accent-blue font-semibold print:text-blue-700">
                    Haris &amp; Co. Academy (HACA) | Calicut, Kerala, India
                  </div>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600 whitespace-nowrap">
                  Jul 2024 – Dec 2024
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1.5 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Completed a six-month Flutter and Dart program and delivered a Student Management System as the final project.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mb-8 print:mb-6">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-4">
            Selected Projects
          </h2>

          <div className="space-y-5">
            {/* Dkenz Shawarma */}
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Dkenz Shawarma – Restaurant POS / Branch App (Saudi Arabia)
                  </span>{" "}
                  <span className="font-mono text-xs text-amber-500 font-semibold">
                    | In development
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, Localization (English LTR / Arabic RTL)
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Building the branch-side POS app for a Saudi client; the customer app is developed separately by another developer.</li>
                <li>Fully localized in English (LTR) and Arabic (RTL), including layout mirroring.</li>
                <li>Features: receive and take orders, update order status, and print bills on thermal printers with an on-screen bill preview.</li>
                <li>Wrote unit tests and Patrol end-to-end tests for the app.</li>
              </ul>
            </div>

            {/* Solo Gadget Mart */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Solo Gadget Mart – Full-Stack E-commerce Platform
                  </span>{" "}
                  <span className="font-mono text-xs text-muted">
                    | Personal project
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Next.js, Supabase, Razorpay, WebSockets
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Built a full-stack store with an admin dashboard, WebSocket-based order alerts, shared cart state and Razorpay checkout.</li>
              </ul>
            </div>

            {/* D-Libre */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    D-Libre – Multi-Service Mobility &amp; Logistics (Dominican Republic)
                  </span>{" "}
                  <span className="font-mono text-xs text-emerald-500 font-semibold">
                    | Live on Google Play &amp; App Store
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, Dart, BLoC, DDD, Pusher, AZUL, PayPal
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Built features for cab booking, motorcycle taxi, parcel delivery, courier and highway cargo services.</li>
                <li>Integrated Pusher real-time events, AZUL and PayPal payments, deep linking and PDF generation/sharing.</li>
              </ul>
            </div>

            {/* Action Club */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Action Club – Community Fitness Platform
                  </span>{" "}
                  <span className="font-mono text-xs text-accent-blue font-semibold">
                    | 10K+ Downloads • 4.4★ Rating
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, FCM, Localization, Provider
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Migrated push notifications from OneSignal to Firebase Cloud Messaging.</li>
                <li>Implemented localization in 4 languages and refactored UI and state management.</li>
              </ul>
            </div>

            {/* Imprints Academy */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Imprints Academy – Learning Management App
                  </span>{" "}
                  <span className="font-mono text-xs text-accent-blue font-semibold">
                    | 5K+ Downloads • 4.9★ Rating
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, REST APIs, FCM, Razorpay, Skeletonizer
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Added FCM push notifications and shimmer loading states to improve perceived performance.</li>
                <li>Fixed payment verification edge cases by redesigning API response handling.</li>
              </ul>
            </div>

            {/* Foodmine */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Foodmine – Food &amp; Grocery Delivery Product
                  </span>{" "}
                  <span className="font-mono text-xs text-muted">
                    | 3 apps: Customer, Vendor, Delivery Partner
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, Pusher, FCM, Geolocation, REST APIs
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Built Flutter UI and features across the apps, including Pusher live updates, FCM notifications and live driver tracking.</li>
              </ul>
            </div>

            {/* Stethzcope */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Stethzcope – Telemedicine App
                  </span>{" "}
                  <span className="font-mono text-xs text-accent-blue font-semibold">
                    | Agora SDK
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter, Agora WebRTC, Audio &amp; Video
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Reworked a legacy Agora RTC integration to restore stable audio and video consultation calls.</li>
              </ul>
            </div>

            {/* Lume Jewellery */}
            <div className="space-y-1.5 pt-2 border-t border-dot/60">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-display font-bold text-sm sm:text-base text-text print:text-gray-900">
                    Lume Jewellery – E-commerce Web App
                  </span>{" "}
                  <span className="font-mono text-xs text-muted">
                    | Personal project
                  </span>
                </div>
                <span className="font-mono text-xs text-muted print:text-gray-600">
                  Flutter Web, Firebase, Provider, Razorpay
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 font-body text-xs sm:text-sm text-muted print:text-gray-800 leading-relaxed">
                <li>Built a checkout flow with Firestore-based inventory transaction handling.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-8 print:mb-6">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-3">
            Technical Skills
          </h2>

          <div className="space-y-2 text-xs sm:text-sm font-body leading-relaxed text-muted print:text-gray-800">
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Languages &amp; Frameworks:</strong>{" "}
              Dart, JavaScript, HTML, CSS; Flutter, Next.js
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Backend &amp; Data:</strong>{" "}
              REST APIs, JSON, Firebase (Auth, Firestore, FCM), Supabase
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Architecture &amp; State:</strong>{" "}
              BLoC, Provider, Riverpod, DDD, Clean Architecture
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Integrations:</strong>{" "}
              Pusher (WebSockets), Agora SDK, AZUL, PayPal, Razorpay
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Testing:</strong>{" "}
              Flutter unit testing, Patrol end-to-end testing
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Troubleshooting &amp; Support:</strong>{" "}
              Production debugging, root-cause analysis, Firebase Crashlytics, API testing (Postman), bug fixing across client apps
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">AI-Assisted Development:</strong>{" "}
              Google Antigravity, Claude and Codex in VS Code for rapid prototyping and feature delivery; MCP (Model Context Protocol) with Figma and Postman; built a Laravel project with AI assistance
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Tools &amp; Workflow:</strong>{" "}
              Git, GitHub (branching, pull requests, GitHub Actions for CI/CD), Postman, VS Code, Android Studio
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Features:</strong>{" "}
              Localization (English / Arabic RTL), Deep Linking, Background Location Tracking, PDF Generation/Sharing
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-8 print:mb-6">
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-3">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs sm:text-sm">
            <div>
              <strong className="font-display font-bold text-text print:text-gray-900">
                Bachelor of Commerce (B.Com), Computer Applications
              </strong>{" "}
              <span className="text-muted print:text-gray-600">| University of Calicut · Calicut, Kerala, India</span>
            </div>
            <span className="font-mono text-muted print:text-gray-600">
              Aug 2020 – Jun 2024
            </span>
          </div>
        </section>

        {/* Other Information */}
        <section>
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-text print:text-gray-900 border-b border-dot pb-1.5 mb-3">
            Other Information
          </h2>
          <div className="space-y-1.5 text-xs sm:text-sm font-body text-muted print:text-gray-800">
            <div>
              <strong className="text-text print:text-gray-900 font-mono">Languages:</strong>{" "}
              English (fluent), Malayalam (native), Tamil (intermediate), Hindi (basic)
            </div>
            <div>
              <strong className="text-text print:text-gray-900 font-mono">References:</strong>{" "}
              Available upon request
            </div>
          </div>
        </section>
      </article>

      {/* Floating Bottom Download Bar on Mobile (Hidden in print) */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40 bg-card/95 backdrop-blur-md border border-dot p-3 rounded-xl shadow-lg flex items-center justify-between gap-2 print:hidden">
        <a
          href="/Sahal_Muhammed_IT_Software_Engineer.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 text-center rounded-lg bg-accent-blue text-white font-mono text-xs font-medium flex items-center justify-center gap-1.5"
        >
          <span>View PDF</span>
        </a>
        <a
          href="/Sahal_Muhammed_IT_Software_Engineer.pdf"
          download="Sahal_Muhammed_IT_Software_Engineer.pdf"
          className="flex-1 py-2 text-center rounded-lg bg-bg border border-dot text-text font-mono text-xs flex items-center justify-center gap-1.5"
        >
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Heart,
  LockKeyhole,
  MapPin,
  Menu,
  MessageCircle,
  PawPrint,
  Phone,
  QrCode,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";

const whatsappNumber = "923353210177";
const whatsappBase = `https://wa.me/${whatsappNumber}`;

const navLinks = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

const trustItems = [
  "Works on all phones",
  "No app needed",
  "Waterproof",
  "Setup in 2 mins",
];

const steps = [
  {
    title: "Your pet wears the tag",
    body: "Attach the NFC + QR PetLink tag to their collar.",
    icon: PawPrint,
  },
  {
    title: "Someone taps or scans",
    body: "Works on any phone, with no app to install.",
    icon: ScanLine,
  },
  {
    title: "Your info appears instantly",
    body: "They see your number, and you get notified.",
    icon: Phone,
  },
];

const features = [
  {
    title: "NFC Tap & QR Scan",
    body: "Works on all smartphones, no app.",
    icon: Smartphone,
  },
  {
    title: "Lost Pet Alerts",
    body: "Notified the moment someone scans.",
    icon: BellRing,
  },
  {
    title: "Live Last-Seen Location",
    body: "Know where your pet was spotted.",
    icon: MapPin,
  },
  {
    title: "Pet Health Reminders",
    body: "Vaccine, deworming, and vet reminders.",
    icon: CalendarCheck,
  },
  {
    title: "Multiple Pets",
    body: "One account for all your pets.",
    icon: Users,
  },
  {
    title: "Private & Secure",
    body: "Encrypted, protected, never sold.",
    icon: LockKeyhole,
  },
];

const testimonials = [
  {
    name: "Amna K.",
    city: "Karachi",
    quote:
      "My cat Luna went missing and someone scanned the tag within an hour. Got her back the same day.",
  },
  {
    name: "Bilal R.",
    city: "Lahore",
    quote:
      "Setup took 2 minutes. The metal tag looks premium and my dog wears it all the time.",
  },
  {
    name: "Sana M.",
    city: "Islamabad",
    quote:
      "The lost mode alert is brilliant. Peace of mind for every pet owner.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Rs 500-800",
    cadence: "one-time",
    button: "Order on WhatsApp",
    tone: "starter",
    description: "A simple physical tag with your pet's live profile.",
    message: "Hi PetLink, I want to order the Starter physical tag.",
    features: [
      "Plastic NFC+QR Tag",
      "Pet Profile",
      "Scan Notifications",
      "Basic Analytics",
      "Update anytime",
    ],
  },
  {
    name: "Premium",
    price: "Rs 1500-3000",
    cadence: "one-time",
    button: "Order on WhatsApp",
    badge: "Most Popular",
    tone: "premium",
    description: "Our premium physical metal tag for everyday protection.",
    message: "Hi PetLink, I want to order the Premium metal tag.",
    features: [
      "Metal Engraved Tag",
      "Everything in Starter",
      "Advanced Analytics",
      "Priority Support",
    ],
  },
  {
    name: "Premium+ Care Plan",
    price: "Rs 299",
    cadence: "monthly",
    button: "Add Care Plan",
    tone: "subscription",
    description: "Optional monthly add-on for any PetLink physical tag.",
    message:
      "Hi PetLink, I want to add the Premium+ Care Plan to a PetLink tag.",
    comingSoon:
      "Coming later: Activity tracking with PetLink Smart Collar. Requires smart collar hardware.",
    features: [
      "Urgent lost mode alert page",
      "Last-seen scan map/history",
      "Instant scan notifications",
      "Vaccine and vet reminders",
      "Multiple pet profiles",
      "Custom Themes",
    ],
  },
];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 34, rotate: -0.6 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

function buildWhatsAppUrl(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

function SectionReveal({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
    >
      {children}
    </motion.section>
  );
}

function DoodleFilters() {
  return (
    <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0">
      <filter id="roughen">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.025"
          numOctaves="3"
          seed="7"
        />
        <feDisplacementMap in="SourceGraphic" scale="2.5" />
      </filter>
      <filter id="tinyRoughen">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.055"
          numOctaves="2"
          seed="11"
        />
        <feDisplacementMap in="SourceGraphic" scale="1.15" />
      </filter>
    </svg>
  );
}

function RoughBox({
  children,
  className = "",
  rotate = "-0.45deg",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
}) {
  return (
    <div
      className={`rough-box ${className}`}
      style={{ "--rough-rotate": rotate } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

function WhatsAppButton({
  children = "Order on WhatsApp",
  className = "",
  message = "Hi PetLink, I want to order a PetLink tag.",
  pulse = false,
}: {
  children?: React.ReactNode;
  className?: string;
  message?: string;
  pulse?: boolean;
}) {
  return (
    <motion.a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      className={`doodle-button bg-[#1DAA55] text-white ${className}`}
      animate={pulse ? { rotate: [-1, 1, -1], y: [0, -2, 0] } : undefined}
      transition={
        pulse
          ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {children}
    </motion.a>
  );
}

function LogoMark() {
  return (
    <span className="rough-logo relative block h-14 w-14 shrink-0 overflow-hidden bg-white sm:h-16 sm:w-16">
      <Image
        src="/images/logopetlink-mark.png"
        alt=""
        fill
        sizes="(min-width: 640px) 64px, 56px"
        className="object-cover"
        priority
      />
    </span>
  );
}

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="PetLink home">
      <LogoMark />
      <span className="leading-tight">
        <span className="font-display block text-2xl font-black text-[var(--ink)] group-hover:rotate-[-1deg]">
          PetLink
        </span>
        <span className="block max-w-[11rem] text-[11px] font-black uppercase tracking-[0.11em] text-[var(--muted-ink)] sm:max-w-none sm:text-xs sm:tracking-[0.2em]">
          Love them. Protect them.
        </span>
      </span>
    </a>
  );
}

function DoodlePetHero() {
  return (
    <RoughBox className="paper-card relative min-h-[390px] rotate-[1deg] overflow-hidden p-5 text-[var(--ink)] sm:min-h-[520px] sm:p-8">
      <div className="absolute left-6 top-7 rotate-[-10deg] text-sm font-black uppercase tracking-[0.22em] text-[var(--teal)]">
        tap / scan / home
      </div>
      <svg
        viewBox="0 0 650 570"
        className="mx-auto mt-10 h-auto w-full max-w-[620px] overflow-visible"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="12"
          filter="url(#roughen)"
        >
          <path d="M92 399c18-77 49-140 92-183" />
          <path d="M160 212c-57-59-34-122 45-157 40-18 87-19 122 19 47-6 89 9 105 45 25 56-10 127-86 159" />
          <path d="M166 136c12 80-13 143-54 144-31 0-66-58-55-101 9-35 42-62 109-43Z" />
          <path d="M230 171c5 45-7 77-34 95" />
          <path d="M289 142c16-10 50-17 82-3" />
          <path d="M333 194c31 20 80 0 77-45" />
          <path d="M379 144c23-15 48-5 47 17" />
          <path d="M258 218c10 23 59 33 89 8" />
        </g>
        <g filter="url(#roughen)">
          <path
            d="M150 288c67 31 142 35 215 11"
            fill="none"
            stroke="var(--teal)"
            strokeLinecap="round"
            strokeWidth="30"
          />
          <path
            d="M150 288c67 31 142 35 215 11"
            fill="none"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <path
            d="M256 322c-4 31 7 51 28 51 19 0 32-19 25-51"
            fill="white"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <circle
            cx="281"
            cy="414"
            r="55"
            fill="var(--teal)"
            stroke="var(--ink)"
            strokeWidth="9"
          />
          <path
            d="M253 393c24-20 52-19 75 0M264 410c15-12 34-13 51 0"
            fill="none"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <text
            x="281"
            y="446"
            textAnchor="middle"
            className="font-display fill-[var(--ink)] text-[42px]"
          >
            NFC
          </text>
        </g>
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="12"
          filter="url(#roughen)"
        >
          <path d="M378 424c20-72 39-127 84-171" />
          <path d="M426 255c24-47 132-54 179 3 35 43 44 114 42 172" />
          <path d="M450 256l-2-74 54 45" />
          <path d="M591 249l29-70 42 80" />
          <path d="M489 305c14-28 39-27 51 0" />
          <path d="M592 305c13-27 38-28 50-1" />
          <path d="M538 345c13 20 43 21 57 0" />
          <path d="M564 345v23" />
          <path d="M427 341h-52M426 374h-61M642 335h58M642 369h54" />
        </g>
        <g filter="url(#roughen)">
          <path
            d="M472 382c60 21 113 20 164-1"
            fill="none"
            stroke="var(--coral)"
            strokeLinecap="round"
            strokeWidth="28"
          />
          <path
            d="M472 382c60 21 113 20 164-1"
            fill="none"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <path
            d="M541 403c-3 23 8 37 25 37 17-1 27-15 23-38"
            fill="white"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="7"
          />
          <circle
            cx="566"
            cy="482"
            r="44"
            fill="var(--coral)"
            stroke="var(--ink)"
            strokeWidth="8"
          />
          <path
            d="M544 464c16-15 33-15 49 0M552 478c9-8 24-8 31 0"
            fill="none"
            stroke="var(--ink)"
            strokeLinecap="round"
            strokeWidth="7"
          />
          <text
            x="566"
            y="508"
            textAnchor="middle"
            className="font-display fill-[var(--ink)] text-[31px]"
          >
            NFC
          </text>
        </g>
        <path
          d="M469 93c-24-67 66-74 44-1 57-42 88 34-21 91"
          fill="none"
          stroke="var(--coral)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="14"
          filter="url(#roughen)"
        />
        <path
          d="M37 76c44-27 73-26 104 6"
          fill="none"
          stroke="var(--mustard)"
          strokeDasharray="10 18"
          strokeLinecap="round"
          strokeWidth="8"
        />
      </svg>
      <RoughBox className="absolute bottom-5 left-5 max-w-[14rem] bg-[var(--mustard)] p-4 text-[var(--ink)]">
        <p className="font-display text-xl font-black leading-5">Someone scanned!</p>
        <p className="mt-1 text-sm font-bold">Owner notified by WhatsApp</p>
      </RoughBox>
      <RoughBox
        rotate="1.2deg"
        className="absolute right-5 top-6 hidden bg-white p-4 text-[var(--ink)] sm:block"
      >
        <QrCode className="h-10 w-10" aria-hidden="true" />
        <p className="font-display mt-1 text-lg font-black">QR + NFC</p>
      </RoughBox>
    </RoughBox>
  );
}

function DoodleIcon({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`rough-circle grid place-items-center ${className}`}>
      {children}
    </span>
  );
}

function PhoneMockup({ mode }: { mode: "normal" | "lost" }) {
  const lost = mode === "lost";

  return (
    <RoughBox
      rotate={lost ? "1.3deg" : "-1deg"}
      className={`paper-card mx-auto w-full max-w-[340px] p-4 text-[var(--ink)] ${
        lost ? "bg-[#fff5ef]" : "bg-white"
      }`}
    >
      <div className="rough-phone mx-auto overflow-hidden bg-[var(--paper)]">
        <div
          className={`p-5 ${
            lost
              ? "bg-[var(--coral)] text-[var(--ink)]"
              : "bg-[var(--teal)] text-[var(--ink)]"
          }`}
        >
          <div className="flex items-center justify-between text-sm font-black">
            <span>petlink.pk/max</span>
            <QrCode className="h-5 w-5" aria-hidden="true" />
          </div>
          {lost ? (
            <div className="mt-6 space-y-3">
              <span className="doodle-chip bg-white text-[var(--ink)]">
                Lost alert
              </span>
              <h3 className="font-display text-4xl font-black leading-tight">
                Max is LOST
              </h3>
              <p className="text-base font-black">
                Please help us bring Max home!
              </p>
            </div>
          ) : (
            <div className="mt-6 flex items-center gap-4">
              <DoodleIcon className="h-20 w-20 bg-white text-[var(--ink)]">
                <PawPrint className="h-11 w-11" aria-hidden="true" />
              </DoodleIcon>
              <div>
                <h3 className="font-display text-4xl font-black">Max</h3>
                <p className="text-sm font-black">Golden Retriever, 3 yrs</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4 p-5">
          {lost ? (
            <>
              <RoughBox className="bg-white p-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--coral-dark)]">
                  Reward
                </p>
                <p className="font-display mt-1 text-3xl font-black">
                  Rs 5,000
                </p>
              </RoughBox>
              <RoughBox rotate="0.8deg" className="bg-white p-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--muted-ink)]">
                  Last Seen
                </p>
                <p className="mt-1 font-black">Karachi, Today 3:12 PM</p>
              </RoughBox>
              <div className="grid grid-cols-2 gap-3">
                <button className="doodle-mini-button bg-[#1DAA55] text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Owner
                </button>
                <button className="doodle-mini-button bg-[var(--ink)] text-white">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </button>
              </div>
              <RoughBox className="bg-[var(--mustard)] p-4 text-sm font-black leading-6">
                Do not chase. Please call the owner if you spot Max.
              </RoughBox>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <button className="doodle-mini-button bg-[#1DAA55] text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Owner
                </button>
                <button className="doodle-mini-button bg-[var(--ink)] text-white">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </button>
              </div>
              {[
                ["Owner", "Ali Raza 03XX-XXXXXXX"],
                ["Emergency", "Sara Raza (Sister)"],
                ["Reward", "Rs 5,000"],
                ["Medical", "No known allergies"],
                ["Vaccination", "Up to date"],
                ["Vet", "Happy Paws Clinic"],
                ["Last Seen", "Karachi"],
              ].map(([label, value], index) => (
                <RoughBox
                  key={label}
                  rotate={index % 2 === 0 ? "-0.7deg" : "0.8deg"}
                  className="bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-black uppercase tracking-[0.16em] text-[var(--muted-ink)]">
                      {label}
                    </span>
                    <span className="max-w-[58%] text-right text-sm font-black">
                      {value}
                    </span>
                  </div>
                </RoughBox>
              ))}
            </>
          )}
        </div>
      </div>
    </RoughBox>
  );
}

function OrderForm() {
  const [plan, setPlan] = useState("Premium");

  const plans = useMemo(() => pricing.map((item) => item.name), []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hi PetLink, I want to place an order.",
      `Name: ${data.get("name") || ""}`,
      `City: ${data.get("city") || ""}`,
      `Phone: ${data.get("phone") || ""}`,
      `Pet: ${data.get("pet") || ""}`,
      `Plan: ${data.get("plan") || plan}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <RoughBox className="paper-card p-5 md:p-7">
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="field-label">Your name</span>
          <input name="name" required placeholder="Ali Raza" className="field-doodle" />
        </label>
        <label className="space-y-2">
          <span className="field-label">City</span>
          <input name="city" required placeholder="Karachi" className="field-doodle" />
        </label>
        <label className="space-y-2">
          <span className="field-label">Phone</span>
          <input
            name="phone"
            required
            placeholder="03XX-XXXXXXX"
            className="field-doodle"
          />
        </label>
        <label className="space-y-2">
          <span className="field-label">Pet name</span>
          <input name="pet" required placeholder="Max" className="field-doodle" />
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="field-label">Choose tag</span>
          <select
            name="plan"
            value={plan}
            onChange={(event) => setPlan(event.target.value)}
            className="field-doodle"
          >
            {plans.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="doodle-button bg-[#1DAA55] text-white md:col-span-2"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Send Order on WhatsApp
        </button>
      </form>
    </RoughBox>
  );
}

function DoodleDivider({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-12 w-full text-[var(--ink)] ${flip ? "scale-y-[-1]" : ""}`}
    >
      <path
        d="M0 42c124 26 225-18 348 5 121 23 207 44 343 10 112-29 232-43 337-10 65 21 119 18 172 3"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="5"
        filter="url(#roughen)"
      />
    </svg>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headlineWords = "Find my pet. Give them a voice.".split(" ");

  return (
    <main id="top" className="paper-bg min-h-screen overflow-hidden pb-24 md:pb-0">
      <DoodleFilters />

      <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(255,248,226,0.78)] px-3 py-3 backdrop-blur-sm">
        <RoughBox className="mx-auto max-w-7xl bg-[rgba(255,248,226,0.94)] px-4 py-3 backdrop-blur-md">
          <nav className="flex items-center justify-between gap-3">
            <Logo />
            <div className="hidden items-center gap-2 md:flex">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-doodle-link"
                  style={
                    { "--rough-rotate": index % 2 ? "0.7deg" : "-0.6deg" } as React.CSSProperties
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="hidden md:block">
              <WhatsAppButton className="px-5 py-3" />
            </div>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen((open) => !open)}
              className="doodle-icon-button md:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 grid gap-3 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="nav-doodle-link bg-white"
                >
                  {link.label}
                </a>
              ))}
              <WhatsAppButton className="w-full" />
            </motion.div>
          ) : null}
        </RoughBox>
      </header>

      <section className="relative px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="doodle-star left-[6%] top-36" />
          <span className="doodle-star right-[9%] top-32 rotate-45" />
          <span className="absolute bottom-24 left-[8%] rotate-[-18deg] text-6xl text-[var(--coral)]">
            !
          </span>
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="relative z-10 max-w-3xl"
          >
            <motion.div
              variants={sectionVariants}
              className="mb-5 inline-flex rotate-[-1.5deg] items-center gap-2 bg-[var(--mustard)] px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-[var(--ink)] rough-underline"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              NFC + QR Pet ID Tags
            </motion.div>
            <h1 className="font-display flex flex-wrap gap-x-4 text-6xl font-black leading-[0.88] text-[var(--ink)] sm:text-7xl lg:text-8xl">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 30, rotate: index % 2 ? 3 : -3 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotate: index % 2 ? -1 : 1,
                      transition: {
                        duration: 0.55,
                        delay: index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              variants={sectionVariants}
              className="mt-7 max-w-2xl text-2xl font-black leading-9 text-[var(--muted-ink)]"
            >
              NFC + QR Pet ID Tags that instantly show your pet&apos;s profile
              to anyone who finds them — no app needed.
            </motion.p>
            <motion.div variants={sectionVariants} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton className="px-7 py-4 text-lg" pulse />
              <a href="#how-it-works" className="doodle-button bg-white text-[var(--ink)]">
                See How It Works
              </a>
            </motion.div>
            <motion.div
              variants={sectionVariants}
              className="mt-8 flex flex-wrap gap-3"
              aria-label="PetLink trust signals"
            >
              {trustItems.map((item, index) => (
                <span
                  key={item}
                  className="doodle-chip bg-white text-[var(--ink)]"
                  style={
                    { "--rough-rotate": index % 2 ? "0.8deg" : "-0.8deg" } as React.CSSProperties
                  }
                >
                  <CheckCircle2 className="h-4 w-4 text-[#1DAA55]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 42, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <DoodlePetHero />
          </motion.div>
        </div>
      </section>

      <DoodleDivider />

      <SectionReveal id="how-it-works" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p>Simple as 1-2-3</p>
            <h2>Anyone who finds your pet can reach you instantly.</h2>
            <WhatsAppButton />
          </div>
          <motion.div variants={staggerContainer} className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div key={step.title} variants={sectionVariants}>
                <RoughBox
                  rotate={index % 2 === 0 ? "-1deg" : "1deg"}
                  className="paper-card relative min-h-full p-7"
                >
                  <span className="absolute right-6 top-4 font-display text-7xl font-black text-[rgba(33,31,24,0.08)]">
                    {index + 1}
                  </span>
                  <DoodleIcon className="h-16 w-16 bg-[var(--mustard)] text-[var(--ink)]">
                    <step.icon className="h-8 w-8" aria-hidden="true" />
                  </DoodleIcon>
                  <h3 className="font-display relative mt-7 text-3xl font-black text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="relative mt-3 text-lg font-bold leading-7 text-[var(--muted-ink)]">
                    {step.body}
                  </p>
                </RoughBox>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal id="product-demo" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mx-auto">Product Demo</p>
            <h2 className="font-display mt-4 text-5xl font-black leading-none text-[var(--ink)] sm:text-7xl">
              What they see when they scan
            </h2>
          </div>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -70, rotate: -3 }}
              whileInView={{ opacity: 1, x: 0, rotate: -1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <PhoneMockup mode="normal" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 70, rotate: 3 }}
              whileInView={{ opacity: 1, x: 0, rotate: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            >
              <PhoneMockup mode="lost" />
            </motion.div>
          </div>
          <RoughBox className="paper-card mx-auto mt-10 max-w-3xl p-6 text-center">
            <p className="text-2xl font-black leading-9 text-[var(--ink)]">
              Mark your pet as lost from your phone — profile switches to alert
              mode automatically.
            </p>
            <div className="mt-6">
              <WhatsAppButton>Start with PetLink</WhatsAppButton>
            </div>
          </RoughBox>
        </div>
      </SectionReveal>

      <DoodleDivider flip />

      <SectionReveal id="features" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p>Features</p>
            <h2>Built for the moment your pet needs help.</h2>
            <WhatsAppButton>Ask about features</WhatsAppButton>
          </div>
          <motion.div variants={staggerContainer} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div key={feature.title} variants={sectionVariants}>
                <RoughBox
                  rotate={index % 2 ? "0.9deg" : "-0.9deg"}
                  className="paper-card min-h-full p-6 transition hover:rotate-[-1deg] hover:bg-white"
                >
                  <DoodleIcon className="h-14 w-14 bg-[var(--teal)] text-[var(--ink)]">
                    <feature.icon className="h-7 w-7" aria-hidden="true" />
                  </DoodleIcon>
                  <h3 className="font-display mt-5 text-3xl font-black text-[var(--ink)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-lg font-bold leading-7 text-[var(--muted-ink)]">
                    {feature.body}
                  </p>
                </RoughBox>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal id="testimonials" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="section-heading">
            <p>Social Proof</p>
            <h2>Pet owners in Karachi love it</h2>
            <WhatsAppButton>Join them today</WhatsAppButton>
          </div>
          <motion.div variants={staggerContainer} className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.figure key={testimonial.name} variants={sectionVariants}>
                <RoughBox
                  rotate={index === 1 ? "1.1deg" : "-0.8deg"}
                  className="paper-card speech-bubble min-h-full p-7"
                >
                  <div className="flex gap-1 text-[var(--mustard)]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-6 w-6 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-2xl font-black leading-9 text-[var(--ink)]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="font-display mt-6 text-xl font-black text-[var(--muted-ink)]">
                    {testimonial.name}, {testimonial.city}
                  </figcaption>
                </RoughBox>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal id="pricing" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label mx-auto">Pricing</p>
            <h2 className="font-display mt-4 text-5xl font-black leading-none text-[var(--ink)] sm:text-7xl">
              Choose your tag
            </h2>
            <p className="mt-5 text-xl font-black leading-8 text-[var(--muted-ink)]">
              Starter and Premium include a physical NFC + QR tag. Premium+
              is an optional monthly care add-on for extra alerts, history, and
              reminders.
            </p>
          </div>
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {pricing.map((tier, index) => {
              const premium = tier.tone === "premium";
              return (
                <motion.article
                  key={tier.name}
                  whileHover={{ y: -8, rotate: index % 2 ? -1.5 : 1.5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <RoughBox
                    rotate={index % 2 === 0 ? "-0.8deg" : "0.9deg"}
                    className={`relative min-h-full p-7 ${
                      premium
                        ? "bg-[var(--ink)] text-white"
                        : "paper-card text-[var(--ink)]"
                    }`}
                  >
                    {tier.badge ? (
                      <span className="doodle-chip absolute right-5 top-5 bg-[var(--mustard)] text-[var(--ink)]">
                        {tier.badge}
                      </span>
                    ) : null}
                    <h3 className="font-display pr-28 text-4xl font-black">
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-3 min-h-[4.5rem] text-lg font-bold leading-7 ${
                        premium ? "text-white/80" : "text-[var(--muted-ink)]"
                      }`}
                    >
                      {tier.description}
                    </p>
                    <div className="mt-6">
                      <span className="font-display text-5xl font-black">
                        {tier.price}
                      </span>
                      <span
                        className={`ml-2 text-base font-black ${
                          premium ? "text-white/70" : "text-[var(--muted-ink)]"
                        }`}
                      >
                        {tier.cadence}
                      </span>
                    </div>
                    <ul className="mt-8 space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-lg font-black">
                          <CheckCircle2
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                              premium ? "text-[var(--mustard)]" : "text-[#1DAA55]"
                            }`}
                            aria-hidden="true"
                          />
                          <span className={premium ? "text-white/90" : "text-[var(--muted-ink)]"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {"comingSoon" in tier ? (
                      <RoughBox className="mt-6 bg-[var(--mustard)] p-4 text-sm font-black leading-6 text-[var(--ink)]">
                        <span className="inline-flex items-center gap-2">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                          {tier.comingSoon}
                        </span>
                      </RoughBox>
                    ) : null}
                    <WhatsAppButton className="mt-8 w-full" message={tier.message}>
                      {tier.button}
                    </WhatsAppButton>
                  </RoughBox>
                </motion.article>
              );
            })}
          </div>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-2xl font-black text-[var(--ink)]">
              Not sure which to pick? Message us on WhatsApp and we&apos;ll help.
            </p>
            <div className="mt-6">
              <WhatsAppButton>Help me choose</WhatsAppButton>
            </div>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal id="quick-order" className="scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Quick Order</p>
            <h2 className="font-display mt-4 text-5xl font-black leading-none text-[var(--ink)] sm:text-7xl">
              Tell us your pet&apos;s name. We&apos;ll handle the rest.
            </h2>
            <p className="mt-5 text-xl font-black leading-8 text-[var(--muted-ink)]">
              Fill this in and your details open as a WhatsApp order message.
            </p>
            <RoughBox className="mt-8 bg-[var(--teal)] p-5">
              <div className="flex items-center gap-4">
                <DoodleIcon className="h-16 w-16 shrink-0 bg-white text-[var(--ink)]">
                  <Sparkles className="h-8 w-8" aria-hidden="true" />
                </DoodleIcon>
                <p className="text-lg font-black leading-7 text-[var(--ink)]">
                  Best for first-time buyers: Premium metal engraved tag. Add
                  Premium+ only if you want ongoing alerts, history, and reminders.
                </p>
              </div>
            </RoughBox>
          </div>
          <OrderForm />
        </div>
      </SectionReveal>

      <SectionReveal className="relative overflow-hidden bg-[var(--ink)] px-4 py-24 text-white sm:px-6 lg:px-8">
        <PawPrint
          className="absolute -right-12 top-8 h-72 w-72 rotate-12 text-white/5"
          aria-hidden="true"
        />
        <Heart
          className="absolute bottom-10 left-8 h-24 w-24 text-[var(--coral)]/30"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <DoodleIcon className="h-20 w-20 bg-[var(--mustard)] text-[var(--ink)]">
            <PawPrint className="h-10 w-10" aria-hidden="true" />
          </DoodleIcon>
          <h2 className="font-display mt-7 text-5xl font-black leading-none sm:text-7xl">
            Peace of mind, always with you.
          </h2>
          <p className="mt-5 text-2xl font-black text-white/80">
            Because they can&apos;t speak for themselves.
          </p>
          <WhatsAppButton className="mt-8 px-9 py-5 text-lg" pulse />
          <p className="mt-5 text-base font-black text-white/60">
            Usually replies within 1 hour · Karachi, Pakistan
          </p>
        </div>
      </SectionReveal>

      <footer id="footer" className="scroll-mt-32 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-4 text-lg font-black text-[var(--muted-ink)]">
              Made with love for pet owners in Pakistan
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-base font-black text-[var(--ink)]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-doodle-link bg-white">
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl("Hi PetLink, I want to order a tag.")}
              target="_blank"
              rel="noreferrer"
              className="nav-doodle-link bg-white"
            >
              WhatsApp
            </a>
          </div>
          <p className="text-base font-black text-[var(--muted-ink)]">
            © 2024 PetLink Pakistan
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 bg-[rgba(255,248,226,0.92)] p-3 backdrop-blur-xl md:hidden">
        <WhatsAppButton className="w-full py-4 text-base" pulse>
          Order on WhatsApp →
        </WhatsAppButton>
      </div>
    </main>
  );
}

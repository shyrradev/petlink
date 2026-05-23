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

const whatsappNumber = "92XXXXXXXXXX";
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
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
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
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-petGreen px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 ${className}`}
      animate={pulse ? { scale: [1, 1.025, 1] } : undefined}
      transition={
        pulse
          ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {children}
    </motion.a>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="PetLink home">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-petNavy text-petGold shadow-soft">
        <PawPrint className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-black tracking-tight text-petNavy">
          PetLink
        </span>
        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Love them. Protect them.
        </span>
      </span>
    </a>
  );
}

function PhoneMockup({ mode }: { mode: "normal" | "lost" }) {
  const lost = mode === "lost";

  return (
    <div
      className={`relative mx-auto w-full max-w-[330px] rounded-[2.2rem] border-[10px] border-petNavy bg-petNavy p-2 shadow-soft ${
        lost ? "rotate-0 lg:rotate-2" : "rotate-0 lg:-rotate-2"
      }`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-petNavy" />
      <div className="min-h-[620px] overflow-hidden rounded-[1.55rem] bg-white">
        <div
          className={`px-5 pb-5 pt-8 ${
            lost
              ? "bg-gradient-to-br from-red-600 to-red-500 text-white"
              : "bg-gradient-to-br from-petBlue to-petNavy text-white"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold opacity-90">
            <span>petlink.pk/max</span>
            <QrCode className="h-5 w-5" aria-hidden="true" />
          </div>
          {lost ? (
            <div className="mt-6 space-y-3">
              <span className="inline-flex rounded-full bg-white/18 px-3 py-1 text-xs font-black uppercase tracking-[0.14em]">
                Lost alert
              </span>
              <h3 className="text-2xl font-black leading-tight">
                Max is LOST
              </h3>
              <p className="text-sm font-semibold text-white/90">
                Please help us bring Max home!
              </p>
            </div>
          ) : (
            <div className="mt-6 flex items-center gap-4">
              <div className="grid h-20 w-20 place-items-center rounded-full bg-white/18 ring-4 ring-white/25">
                <PawPrint className="h-10 w-10 text-petGold" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-2xl font-black">Max</h3>
                <p className="text-sm font-semibold text-white/85">
                  Golden Retriever, 3 yrs
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4 p-5">
          {lost ? (
            <>
              <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-red-600">
                  Reward
                </p>
                <p className="mt-1 text-2xl font-black text-petNavy">
                  Rs 5,000
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  Last Seen
                </p>
                <p className="mt-1 font-extrabold text-petNavy">
                  Karachi, Today 3:12 PM
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-petGreen px-3 py-3 text-sm font-black text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Owner
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-petNavy px-3 py-3 text-sm font-black text-white">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </button>
              </div>
              <div className="rounded-2xl bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900">
                Do not chase. Please call the owner if you spot Max.
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-petGreen px-3 py-3 text-sm font-black text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Owner
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-petNavy px-3 py-3 text-sm font-black text-white">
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
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 rounded-2xl bg-slate-50 p-3"
                >
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    {label}
                  </span>
                  <span className="max-w-[58%] text-right text-sm font-extrabold text-petNavy">
                    {value}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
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
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[2rem] bg-white p-5 shadow-soft md:grid-cols-2 md:p-7">
      <label className="space-y-2">
        <span className="text-sm font-black text-petNavy">Your name</span>
        <input
          name="name"
          required
          placeholder="Ali Raza"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-petBlue focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm font-black text-petNavy">City</span>
        <input
          name="city"
          required
          placeholder="Karachi"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-petBlue focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm font-black text-petNavy">Phone</span>
        <input
          name="phone"
          required
          placeholder="03XX-XXXXXXX"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-petBlue focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <label className="space-y-2">
        <span className="text-sm font-black text-petNavy">Pet name</span>
        <input
          name="pet"
          required
          placeholder="Max"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-petBlue focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <label className="space-y-2 md:col-span-2">
        <span className="text-sm font-black text-petNavy">Choose tag</span>
        <select
          name="plan"
          value={plan}
          onChange={(event) => setPlan(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-petBlue focus:ring-4 focus:ring-blue-100"
        >
          {plans.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-petGreen px-6 py-4 text-base font-black text-white shadow-lg shadow-green-700/20 transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 md:col-span-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Send Order on WhatsApp
      </button>
    </form>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headlineWords = "Find my pet. Give them a voice.".split(" ");

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-petBg pb-20 md:pb-0">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/88 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-extrabold text-slate-600 transition hover:text-petBlue"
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
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-petNavy shadow-sm md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {mobileOpen ? (
          <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-soft md:hidden">
            <div className="mx-auto grid max-w-7xl gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-black text-petNavy"
                >
                  {link.label}
                </a>
              ))}
              <WhatsAppButton className="w-full" />
            </div>
          </div>
        ) : null}
      </header>

      <section className="relative min-h-[92vh] px-4 pt-28 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[-14rem] top-28 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="absolute right-[-10rem] top-36 h-96 w-96 rounded-full bg-amber-100/80 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div
              variants={sectionVariants}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-petBlue shadow-sm"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              NFC + QR Pet ID Tags
            </motion.div>
            <h1 className="flex flex-wrap gap-x-3 text-5xl font-black leading-[1.02] tracking-normal text-petNavy sm:text-6xl lg:text-7xl">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.6,
                        delay: index * 0.09,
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
              className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-slate-600 sm:text-xl"
            >
              NFC + QR Pet ID Tags that instantly show your pet&apos;s profile
              to anyone who finds them — no app needed.
            </motion.p>
            <motion.div variants={sectionVariants} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton className="px-7 py-4 text-base" pulse />
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-petNavy px-7 py-4 text-base font-black text-petNavy transition hover:border-petBlue hover:text-petBlue"
              >
                See How It Works
              </a>
            </motion.div>
            <motion.div
              variants={sectionVariants}
              className="mt-8 flex flex-wrap gap-2"
              aria-label="PetLink trust signals"
            >
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-slate-600 shadow-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-petGreen" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 42, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -left-5 top-8 z-10 hidden rounded-3xl bg-white p-4 shadow-soft sm:block">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-50 text-petGreen">
                  <BellRing className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
                    Scan alert
                  </p>
                  <p className="font-black text-petNavy">Owner notified</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-soft">
              <Image
                src="/images/petlink-hero-dog.png"
                alt="Dog wearing a PetLink ID tag on its collar"
                width={900}
                height={900}
                priority
                unoptimized
                className="aspect-[4/4.35] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-6 rounded-3xl bg-petNavy p-4 text-white shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-petGold text-petNavy">
                  <QrCode className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-white/60">
                    Profile live
                  </p>
                  <p className="font-black">Setup in 2 mins</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionReveal
        id="how-it-works"
        className="scroll-mt-28 bg-white px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-petGold">
                Simple as 1-2-3
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
                Anyone who finds your pet can reach you instantly.
              </h2>
            </div>
            <WhatsAppButton />
          </div>
          <motion.div
            variants={staggerContainer}
            className="mt-12 grid gap-5 md:grid-cols-3"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={sectionVariants}
                className="relative rounded-[1.75rem] border border-slate-100 bg-petBg p-7"
              >
                <span className="absolute right-6 top-5 text-6xl font-black text-white">
                  {index + 1}
                </span>
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-petNavy text-petGold shadow-soft">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="relative mt-7 text-xl font-black text-petNavy">
                  {step.title}
                </h3>
                <p className="relative mt-3 font-semibold leading-7 text-slate-600">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-petBlue">
              Product Demo
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
              What they see when they scan
            </h2>
          </div>
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <PhoneMockup mode="normal" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            >
              <PhoneMockup mode="lost" />
            </motion.div>
          </div>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 rounded-[1.75rem] bg-white p-6 text-center shadow-soft">
            <p className="text-lg font-extrabold leading-8 text-petNavy">
              Mark your pet as lost from your phone — profile switches to alert
              mode automatically.
            </p>
            <WhatsAppButton>Start with PetLink</WhatsAppButton>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal
        id="features"
        className="scroll-mt-28 bg-white px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-petGold">
                Features
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
                Built for the moment your pet needs help.
              </h2>
            </div>
            <WhatsAppButton>Ask about features</WhatsAppButton>
          </div>
          <motion.div
            variants={staggerContainer}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={sectionVariants}
                className="group rounded-[1.5rem] border border-slate-100 bg-petBg p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-soft"
              >
                <span className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-2xl bg-white text-petBlue shadow-sm transition group-hover:bg-petBlue group-hover:text-white">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-black text-petNavy">
                  {feature.title}
                </h3>
                <p className="mt-2 font-semibold leading-7 text-slate-600">
                  {feature.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-petBlue">
                Social Proof
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
                Pet owners in Karachi love it
              </h2>
            </div>
            <WhatsAppButton>Join them today</WhatsAppButton>
          </div>
          <motion.div
            variants={staggerContainer}
            className="mt-12 grid gap-5 lg:grid-cols-3"
          >
            {testimonials.map((testimonial) => (
              <motion.figure
                key={testimonial.name}
                variants={sectionVariants}
                className="rounded-[1.75rem] bg-white p-7 shadow-soft"
              >
                <div className="flex gap-1 text-petGold" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg font-bold leading-8 text-petNavy">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm font-black text-slate-500">
                  {testimonial.name}, {testimonial.city}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      <SectionReveal
        id="pricing"
        className="scroll-mt-28 bg-white px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-petGold">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
              Choose your tag
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-slate-600">
              Starter and Premium include a physical NFC + QR tag. Premium+
              is an optional monthly care add-on for extra alerts, history, and
              reminders.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricing.map((tier) => {
              const premium = tier.tone === "premium";
              return (
                <motion.article
                  key={tier.name}
                  whileHover={{ y: -8, scale: 1.025 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className={`relative rounded-[2rem] border p-7 shadow-soft ${
                    premium
                      ? "border-petGold bg-petNavy text-white"
                      : "border-slate-100 bg-petBg text-petNavy"
                  }`}
                >
                  {tier.badge ? (
                    <span className="absolute right-6 top-6 rounded-full bg-petGold px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-petNavy">
                      {tier.badge}
                    </span>
                  ) : null}
                  <h3 className="pr-28 text-2xl font-black">{tier.name}</h3>
                  <p
                    className={`mt-3 min-h-[3.5rem] text-sm font-bold leading-6 ${
                      premium ? "text-white/70" : "text-slate-600"
                    }`}
                  >
                    {tier.description}
                  </p>
                  <div className="mt-6">
                    <span className="text-4xl font-black tracking-tight">
                      {tier.price}
                    </span>
                    <span
                      className={`ml-2 text-sm font-extrabold ${
                        premium ? "text-white/65" : "text-slate-500"
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  </div>
                  <ul className="mt-8 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 font-bold">
                        <CheckCircle2
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            premium ? "text-petGold" : "text-petGreen"
                          }`}
                          aria-hidden="true"
                        />
                        <span className={premium ? "text-white/88" : "text-slate-600"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {"comingSoon" in tier ? (
                    <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-extrabold leading-6 text-amber-900">
                      <span className="inline-flex items-center gap-2">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        {tier.comingSoon}
                      </span>
                    </div>
                  ) : null}
                  <WhatsAppButton
                    className={`mt-8 w-full ${
                      premium ? "py-4 text-base" : "bg-petGreen"
                    }`}
                    message={tier.message}
                  >
                    {tier.button}
                  </WhatsAppButton>
                </motion.article>
              );
            })}
          </div>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-lg font-extrabold text-petNavy">
              Not sure which to pick? Message us on WhatsApp and we&apos;ll help.
            </p>
            <div className="mt-6">
              <WhatsAppButton>Help me choose</WhatsAppButton>
            </div>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-petBlue">
              Quick Order
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-petNavy sm:text-5xl">
              Tell us your pet&apos;s name. We&apos;ll handle the rest.
            </h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-slate-600">
              Fill this in and your details open as a WhatsApp order message.
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-[1.5rem] bg-white p-5 shadow-sm">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-petGold">
                <Sparkles className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="font-extrabold leading-7 text-petNavy">
                Best for first-time buyers: Premium metal engraved tag. Add
                Premium+ only if you want ongoing alerts, history, and reminders.
              </p>
            </div>
          </div>
          <OrderForm />
        </div>
      </SectionReveal>

      <SectionReveal className="relative overflow-hidden bg-petNavy px-4 py-24 text-white sm:px-6 lg:px-8">
        <PawPrint
          className="absolute -right-12 top-8 h-72 w-72 rotate-12 text-petGold/10"
          aria-hidden="true"
        />
        <Heart
          className="absolute bottom-10 left-8 h-24 w-24 text-white/5"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-3xl bg-petGold text-petNavy shadow-glow">
            <PawPrint className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-7 text-4xl font-black tracking-normal sm:text-6xl">
            Peace of mind, always with you.
          </h2>
          <p className="mt-5 text-xl font-semibold text-white/75">
            Because they can&apos;t speak for themselves.
          </p>
          <WhatsAppButton className="mt-8 px-9 py-5 text-lg" pulse />
          <p className="mt-5 text-sm font-bold text-white/60">
            Usually replies within 1 hour · Karachi, Pakistan
          </p>
        </div>
      </SectionReveal>

      <footer className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-4 font-semibold text-slate-500">
              Made with love for pet owners in Pakistan
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-black text-slate-600">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-petBlue">
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl("Hi PetLink, I want to order a tag.")}
              target="_blank"
              rel="noreferrer"
              className="hover:text-petGreen"
            >
              WhatsApp
            </a>
          </div>
          <p className="text-sm font-bold text-slate-400">
            © 2024 PetLink Pakistan
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-green-700/20 bg-white/94 p-3 backdrop-blur-xl md:hidden">
        <WhatsAppButton className="w-full py-4 text-base" pulse>
          Order on WhatsApp →
        </WhatsAppButton>
      </div>
    </main>
  );
}

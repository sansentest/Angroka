import { useEffect, useState, useCallback, useRef } from "react";
import { Link } from "react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  BookOpen, Calendar, ChevronRight, ArrowRight,
  GraduationCap, FlaskConical, Globe, Trophy,
  Quote, ChevronLeft, ChevronDown, Crown, Medal,
  Star, Briefcase, Users, Award, MapPin,
} from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../data/translations";

/* ─────────────────────────────────────────────────────────
   PALETTE
   Navy  : #003580   Royal blue — headings, bars, nav
   Red   : #C8102E   Cambodian red — accents, highlights
   Gold  : #C8A951   Gold — eyebrows, CTAs
   White : #ffffff   Backgrounds, text on dark
   Light : #f4f6fb   Off-white panels
────────────────────────────────────────────────────────── */

const NAVY  = "#003580";
const RED   = "#C8102E";
const GOLD  = "#C8A951";
const LIGHT = "#f4f6fb";

const heroSlides = [
  { image: "https://images.unsplash.com/photo-1650375684296-b03c06cfda4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920", links: { cta1: "/about",    cta2: "/contact" } },
  { image: "https://images.unsplash.com/photo-1602856580608-15599264e9f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920", links: { cta1: "/academics", cta2: "/faculty"  } },
  { image: "https://images.unsplash.com/photo-1665567034340-6e121d5ef72c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920", links: { cta1: "/news",      cta2: "/gallery"  } },
];

const statsData = [
  { icon: Users,         value: 2500, suffix: "+", idx: 0 },
  { icon: BookOpen,      value: 120,  suffix: "+", idx: 1 },
  { icon: Award,         value: 30,   suffix: "+", idx: 2 },
  { icon: GraduationCap, value: 98,   suffix: "%", idx: 3 },
];

const aGradeStudents = [
  { rank: 1, name: "Sophea Kheang", score: "96/100", stream: "Sciences",
    quote: "Hard work and dedication always pay off. I'm proud to represent our school!",
    quoteKm: "ការខំប្រឹងប្រែង និងការឧទ្ទិសចិត្តតែងតែផ្តល់ផល!",
    image: "https://images.unsplash.com/photo-1638953052562-21e347a142bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    ring: "#D4AF37", bar: "linear-gradient(135deg,#F5D060,#B8860B)", label: "Gold",   labelKm: "មាស",     rlabel: "#1" },
  { rank: 2, name: "Dara Pich",     score: "94/100", stream: "Sciences",
    quote: "Our teachers' support made all the difference in my success.",
    quoteKm: "ការគាំទ្ររបស់គ្រូបង្រៀនបានធ្វើឱ្យការជោគជ័យរបស់ខ្ញុំខុសគ្នា។",
    image: "https://images.unsplash.com/photo-1544168190-79c17527004f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    ring: "#A8A9AD", bar: "linear-gradient(135deg,#D0D0D0,#888)",    label: "Silver", labelKm: "ប្រាក់",   rlabel: "#2" },
  { rank: 3, name: "Sreymom Lim",   score: "93/100", stream: "Social Sciences",
    quote: "I believe every student can achieve greatness with passion and focus.",
    quoteKm: "ខ្ញុំជឿថាសិស្សគ្រប់រូបអាចសម្រេចបានភាពអស្ចារ្យ ជាមួយចិត្តស្រឡាញ់។",
    image: "https://images.unsplash.com/photo-1633061273472-7c62356c7329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    ring: "#C07830", bar: "linear-gradient(135deg,#D4854A,#8B4513)",  label: "Bronze", labelKm: "សំរិទ្ធ", rlabel: "#3" },
  { rank: 4, name: "Visal Mao",     score: "92/100", stream: "Sciences",
    quote: "This school gave me the foundation to reach my dreams. Thank you!",
    quoteKm: "សាលានេះបានផ្តល់ជូនខ្ញុំនូវមូលដ្ឋានដើម្បីសម្រេចក្តីស្រមៃ។",
    image: "https://images.unsplash.com/photo-1698072556956-1a5d2307a7a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    ring: GOLD, bar: `linear-gradient(135deg,${GOLD},#a8893a)`,       label: "Honor",  labelKm: "កិត្តិយស", rlabel: "#4" },
  { rank: 5, name: "Bopha Noun",    score: "91/100", stream: "Social Sciences",
    quote: "Education is the key to a brighter Cambodia. I'm honored to achieve this.",
    quoteKm: "ការអប់រំគឺជាគន្លឹះចំពោះកម្ពុជាដ៏ភ្លឺស្វាង។",
    image: "https://images.unsplash.com/photo-1663128637451-c1d78bbcb5de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    ring: GOLD, bar: `linear-gradient(135deg,${GOLD},#a8893a)`,       label: "Honor",  labelKm: "កិត្តិយស", rlabel: "#5" },
];

const leadership = [
  { name: "Dr. Sophea Chan",  title: "School Principal",          titleKm: "នាយកសាលា",          since: "2010",
    education: "Ph.D. Education — RUPP",
    image: "https://images.unsplash.com/photo-1738566061505-556830f8b8f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "We nurture every student to become the best version of themselves.",
    quoteKm: "យើងចិញ្ចឹមបីបាច់សិស្សគ្រប់រូបឱ្យក្លាយជាខ្លួនឯងដ៏ល្អបំផុត។", accent: NAVY },
  { name: "Mr. Vuthy Kheng",  title: "Vice Principal, Academic",  titleKm: "នាយករង ផ្នែកសិក្សា", since: "2014",
    education: "M.Ed. — University of Cambodia",
    image: "https://images.unsplash.com/photo-1603394336952-3628e17d3920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "Excellence begins with rigorous, caring, and innovative teaching.",
    quoteKm: "ភាពល្អក្នុងការសិក្សាចាប់ផ្តើមជាមួយការបង្រៀនដ៏ច្នៃប្រឌិត។", accent: RED },
  { name: "Ms. Dara Lim",     title: "Vice Principal, Students",  titleKm: "នាយករង ផ្នែកសិស្ស",  since: "2016",
    education: "M.Ed. Counseling — IU Phnom Penh",
    image: "https://images.unsplash.com/photo-1758873268223-f61976493498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    quote: "Every student deserves a safe, inclusive, and inspiring environment.",
    quoteKm: "សិស្សគ្រប់រូបសមនឹងទទួលបានបរិស្ថានសាលាដ៏មានសុវត្ថិភាព និងជំរុញចិត្ត។", accent: NAVY },
];

const programs = [
  { icon: BookOpen,     titleEn: "Sciences & Mathematics", titleKm: "វិទ្យាសាស្ត្រ និងគណិត",  descEn: "Physics, Chemistry, Biology, and Math for university readiness.",       descKm: "រូបវិទ្យា គីមី ជីវវិទ្យា និងគណិតវិទ្យាសម្រាប់សកលវិទ្យាល័យ។", accent: NAVY },
  { icon: Globe,        titleEn: "Languages",             titleKm: "ភាសា",                     descEn: "Khmer, English, and French for global communication skills.",            descKm: "ភាសាខ្មែរ អង់គ្លេស និងបារាំង ដើម្បីជំនាញទំនាក់ទំនងសកល។",          accent: RED  },
  { icon: FlaskConical, titleEn: "Technology & ICT",      titleKm: "បច្ចេកវិទ្យា និង ICT",    descEn: "Programming, digital literacy, and STEM integrated learning.",           descKm: "ការសរសេរកូដ ការចេះដឹងឌីជីថល និងការរៀន STEM ។",                     accent: NAVY },
  { icon: Briefcase,    titleEn: "Vocational Pathway",    titleKm: "ផ្លូវវិជ្ជាជីវៈ",          descEn: "3-year practical skills program for Grade 9–10 entry students.",         descKm: "កម្មវិធី ៣ ឆ្នាំ សម្រាប់សិស្សចូលពីថ្នាក់ ៩–១០។",                   accent: RED  },
];

const newsItems = [
  { id: 1, titleEn: "National Exam 2026: Five Students Achieve Prestigious A Grades", titleKm: "ប្រឡងជាតិ ២០២៦: សិស្ស ៥ នាក់ទទួលបានថ្នាក់ A",  date: "Apr 28, 2026", dateKm: "ថ្ងៃទី ២៨ មេសា ២០២៦", catEn: "Achievement", catKm: "សមិទ្ធផល",    catColor: GOLD, image: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" },
  { id: 2, titleEn: "New Science Laboratory Opened by Ministry Officials",             titleKm: "មន្ទីរពិសោធន៍វិទ្យាសាស្ត្រថ្មីត្រូវបានបើក",        date: "Apr 15, 2026", dateKm: "ថ្ងៃទី ១៥ មេសា ២០២៦", catEn: "Facility",    catKm: "គ្រឿងបរិក្ខារ", catColor: NAVY, image: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" },
  { id: 3, titleEn: "Annual Sports Day 2026 — Celebrating School Spirit & Teamwork",  titleKm: "ទិវាកីឡាប្រចាំឆ្នាំ ២០២៦",                         date: "Mar 30, 2026", dateKm: "ថ្ងៃទី ៣០ មីនា ២០២៦", catEn: "Event",       catKm: "ព្រឹត្តិការណ៍", catColor: RED,  image: "https://images.unsplash.com/photo-1775376723223-7d46d252db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" },
];

/* ─── COUNTER ─── */
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.ceil(target / 55);
    const t = setInterval(() => { v += step; if (v >= target) { setN(target); clearInterval(t); } else setN(v); }, 22);
    return () => clearInterval(t);
  }, [inView, target]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ─── EYEBROW LABEL ─── */
function EyebrowLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className="h-0.5 w-7 rounded" style={{ backgroundColor: light ? "rgba(200,169,81,0.7)" : GOLD }} />
      <span className="text-xs font-bold uppercase tracking-[0.18em]"
        style={{ color: light ? "rgba(200,169,81,0.85)" : GOLD }}>{children}</span>
    </div>
  );
}

/* ─── HERO ─── */
function Hero({ t }: { t: typeof translations.en }) {
  const [cur, setCur] = useState(0);
  const go = useCallback((n: number) => setCur((n + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    const id = setInterval(() => setCur(c => (c + 1) % heroSlides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const slide = heroSlides[cur];
  const text  = t.hero.slides[cur];

  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      {/* BG */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div key={cur} className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}>
          <ImageWithFallback src={slide.image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(108deg, rgba(0,6,28,0.93) 0%, rgba(0,10,40,0.72) 42%, rgba(0,10,40,0.18) 70%, transparent 100%)" }} />
          <div className="absolute bottom-0 inset-x-0 h-36"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.35), transparent)" }} />
        </motion.div>
      </AnimatePresence>

      {/* Cambodian flag stripe — decorative left bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 z-10 hidden md:flex flex-col">
        <div className="flex-1" style={{ backgroundColor: NAVY }} />
        <div className="flex-1" style={{ backgroundColor: RED }} />
        <div className="flex-1" style={{ backgroundColor: "#fff" }} />
        <div className="flex-1" style={{ backgroundColor: RED }} />
        <div className="flex-1" style={{ backgroundColor: NAVY }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16">
        <div className="max-w-[560px]">
          <AnimatePresence mode="wait">
            <motion.div key={`txt-${cur}`}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeOut" }}>

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "rgba(200,169,81,0.16)", border: "1px solid rgba(200,169,81,0.32)", color: GOLD }}>
                {text.badge}
              </div>

              {/* Headline */}
              <h1 style={{ fontSize: "clamp(2.8rem,5.5vw,4.2rem)", fontWeight: 900, lineHeight: 1.06,
                color: "#fff", letterSpacing: "-0.025em" }}>
                {text.title}
                <br />
                <span style={{ color: GOLD }}>{text.titleAccent}</span>
              </h1>

              {/* Red accent underline */}
              <div className="mt-4 mb-6 h-0.5 w-14 rounded" style={{ backgroundColor: RED }} />

              {/* Subtitle */}
              <p className="mb-8 leading-relaxed max-w-[440px]"
                style={{ color: "rgba(255,255,255,0.68)", fontSize: "0.96rem" }}>
                {text.subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link to={slide.links.cta1}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: RED }}>
                  {text.cta1} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to={slide.links.cta2}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:bg-white/10"
                  style={{ border: "1px solid rgba(255,255,255,0.38)", color: "rgba(255,255,255,0.88)" }}>
                  {text.cta2}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mini stats */}
          <div className="mt-12 pt-8 flex flex-wrap gap-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }}>
            {t.hero.miniStats.map((s, i) => (
              <div key={i}>
                <p style={{ color: GOLD, fontWeight: 800, fontSize: "1.05rem" }}>{s.val}</p>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.71rem", marginTop: "2px" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide controls */}
      {([["left-6 md:left-14", ChevronLeft, cur - 1], ["right-6 md:right-8", ChevronRight, cur + 1]] as const).map(([pos, Icon, next]) => (
        <button key={String(pos)} onClick={() => go(Number(next))}
          className={`absolute ${pos} top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-white/15`}
          style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)" }}>
          <Icon className="w-4 h-4 text-white/75" />
        </button>
      ))}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => go(i)} className="rounded-full transition-all duration-300"
            style={{ width: i === cur ? 20 : 6, height: 6,
              backgroundColor: i === cur ? RED : "rgba(255,255,255,0.30)" }} />
        ))}
      </div>

      <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 right-8 z-20 hidden md:block">
        <ChevronDown className="w-4 h-4" style={{ color: "rgba(255,255,255,0.30)" }} />
      </motion.div>
    </section>
  );
}

/* ─── MAIN ─── */
export function Home() {
  const { lang } = useLanguage();
  const t  = translations[lang];
  const km = lang === "km";

  return (
    <div className="overflow-x-hidden bg-white">

      {/* ── HERO ── */}
      <Hero t={t} />

      {/* ── STATS STRIP ── */}
      {/* Three-stripe header: navy / red / navy (Cambodia motif) */}
      <div>
        <div className="h-1 w-full flex">
          <div className="flex-1" style={{ backgroundColor: NAVY }} />
          <div className="flex-1" style={{ backgroundColor: RED }} />
          <div className="flex-1" style={{ backgroundColor: NAVY }} />
        </div>
        <div style={{ backgroundColor: "#001228" }}>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {statsData.map((s, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-3.5 py-5 px-6"
                  style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : undefined }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: i % 2 === 0 ? "rgba(0,53,128,0.45)" : "rgba(200,16,46,0.30)",
                      border: `1px solid ${i % 2 === 0 ? "rgba(0,53,128,0.7)" : "rgba(200,16,46,0.55)"}` }}>
                    <s.icon className="w-4 h-4" style={{ color: i % 2 === 0 ? "#6ea8fe" : "#ff8fa3" }} />
                  </div>
                  <div>
                    <p style={{ color: "#fff", fontWeight: 800, fontSize: "1.05rem", lineHeight: 1 }}>
                      <Counter target={s.value} suffix={s.suffix} />
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.67rem", marginTop: "4px" }}>
                      {t.stats[s.idx].label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── ABOUT SCHOOL ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Image side */}
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]"
                style={{ boxShadow: `0 0 0 4px white, 0 0 0 6px ${NAVY}, 0 32px 70px rgba(0,53,128,0.14)` }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1764645362980-08d8704fd102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
                  alt="Classroom" className="w-full h-full object-cover" />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(0,18,40,0.50) 0%, transparent 55%)" }} />

                {/* Cambodia flag ribbon at bottom */}
                <div className="absolute bottom-0 left-0 right-0 flex h-1.5">
                  <div className="flex-1" style={{ backgroundColor: NAVY }} />
                  <div className="flex-1" style={{ backgroundColor: RED }} />
                  <div className="flex-1" style={{ backgroundColor: "#fff" }} />
                  <div className="flex-1" style={{ backgroundColor: RED }} />
                  <div className="flex-1" style={{ backgroundColor: NAVY }} />
                </div>
              </div>

              {/* Founded badge */}
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl px-5 py-4 text-center shadow-xl"
                style={{ border: `1.5px solid rgba(0,53,128,0.10)` }}>
                <p style={{ color: "#94a3b8", fontSize: "0.58rem", letterSpacing: "0.12em" }}>{t.welcome.estLabel}</p>
                <p style={{ color: NAVY, fontSize: "1.75rem", fontWeight: 900, lineHeight: 1 }}>1996</p>
              </div>

              {/* Top ranked badge */}
              <div className="absolute -bottom-5 -left-5 flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-xl"
                style={{ border: "1.5px solid rgba(200,16,46,0.12)" }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: RED }}>
                  <Trophy className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p style={{ color: "#0f172a", fontSize: "0.78rem", fontWeight: 700 }}>{t.welcome.topRanked}</p>
                  <p style={{ color: "#94a3b8", fontSize: "0.65rem" }}>{t.welcome.topRankedSub}</p>
                </div>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              className="order-1 lg:order-2">
              <EyebrowLabel>{t.welcome.eyebrow}</EyebrowLabel>
              <h2 style={{ fontSize: "clamp(1.9rem, 3vw, 2.7rem)", fontWeight: 900, color: "#0f172a",
                lineHeight: 1.12, letterSpacing: "-0.025em" }}>
                {t.welcome.title}
              </h2>

              {/* Red accent bar */}
              <div className="mt-4 mb-2 flex items-center gap-2">
                <div className="h-0.5 w-10 rounded" style={{ backgroundColor: RED }} />
                <div className="h-0.5 w-5 rounded" style={{ backgroundColor: NAVY }} />
              </div>

              <p className="mb-6 text-sm" style={{ color: "#94a3b8" }}>{t.welcome.subtitle}</p>
              <p className="mb-3.5 leading-relaxed" style={{ color: "#4b5563", fontSize: "0.92rem" }}>{t.welcome.desc1}</p>
              <p className="mb-8 leading-relaxed" style={{ color: "#4b5563", fontSize: "0.92rem" }}>{t.welcome.desc2}</p>

              {/* Checklist — alternating blue / red markers */}
              <div className="space-y-3 mb-8">
                {t.welcome.checklist.map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: i % 2 === 0 ? NAVY : RED }}>
                      <Star className="w-2 h-2 text-white" fill="white" />
                    </div>
                    <span style={{ color: "#374151", fontSize: "0.88rem" }}>{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Mini facts */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {t.welcome.facts.map((f, i) => (
                  <div key={f.label} className="text-center py-4 rounded-2xl"
                    style={{ backgroundColor: i === 1 ? NAVY : i === 2 ? RED : LIGHT,
                      border: i === 0 ? `1px solid #dde3f0` : "none" }}>
                    <p style={{ color: i === 0 ? NAVY : "#fff", fontWeight: 900, fontSize: "1.1rem" }}>{f.value}</p>
                    <p style={{ color: i === 0 ? "#94a3b8" : "rgba(255,255,255,0.65)", fontSize: "0.68rem", marginTop: "2px" }}>{f.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: NAVY }}>
                  {t.welcome.learnMore} <ChevronRight className="w-4 h-4" />
                </Link>
                <Link to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: RED }}>
                  {km ? "ចុះឈ្មោះ" : "Enroll Now"} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="py-24" style={{ backgroundColor: LIGHT }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <EyebrowLabel>{t.programs.eyebrow}</EyebrowLabel>
              <h2 style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.3rem)", fontWeight: 900, color: "#0f172a",
                letterSpacing: "-0.025em" }}>{t.programs.title}</h2>
              <p className="mt-2 max-w-sm" style={{ color: "#64748b", fontSize: "0.9rem" }}>{t.programs.subtitle}</p>
            </div>
            <Link to="/academics"
              className="inline-flex items-center gap-1.5 text-sm font-bold whitespace-nowrap transition-all hover:opacity-70"
              style={{ color: NAVY }}>
              {t.programs.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programs.map((p, i) => (
              <motion.div key={p.titleEn}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                className="bg-white rounded-2xl p-6 flex flex-col"
                style={{ borderTop: `3px solid ${p.accent}`, boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: p.accent }}>
                  <p.icon className="w-5 h-5 text-white" />
                </div>
                <h3 style={{ color: "#0f172a", fontWeight: 700, fontSize: "0.92rem", marginBottom: "8px" }}>
                  {km ? p.titleKm : p.titleEn}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.83rem", lineHeight: 1.65, flex: 1 }}>
                  {km ? p.descKm : p.descEn}
                </p>
                <div className="mt-4 pt-4 flex items-center gap-1 text-xs font-semibold"
                  style={{ borderTop: "1px solid #f1f5f9", color: p.accent }}>
                  {km ? "ស្វែងយល់" : "Learn more"} <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HONOR ROLL ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            {/* Tri-color badge */}
            <div className="inline-flex items-center gap-2 mb-5 overflow-hidden rounded-full"
              style={{ backgroundColor: NAVY, padding: "6px 16px 6px 8px" }}>
              <div className="flex items-center gap-0.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: NAVY, border: "2px solid rgba(255,255,255,0.4)" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: RED }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#fff" }} />
              </div>
              <Trophy className="w-3.5 h-3.5 ml-1" style={{ color: GOLD }} />
              <span className="text-xs font-bold text-white">{t.honor.badge}</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", fontWeight: 900, color: "#0f172a",
              letterSpacing: "-0.025em" }}>
              {t.honor.title}
            </h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-12" style={{ backgroundColor: NAVY }} />
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: RED }} />
              <div className="h-px w-12" style={{ backgroundColor: NAVY }} />
            </div>
            <p className="mt-4 mx-auto max-w-lg" style={{ color: "#64748b", fontSize: "0.9rem" }}>{t.honor.subtitle}</p>
          </div>

          {/* Podium */}
          <div className="grid md:grid-cols-3 gap-5 max-w-3xl mx-auto mb-5 items-end">
            <motion.div className="md:mb-5"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <HonorCard s={aGradeStudents[1]} km={km} />
            </motion.div>
            <motion.div className="relative"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="absolute -inset-2 rounded-3xl opacity-20 blur-2xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse, ${GOLD} 0%, transparent 70%)` }} />
              <HonorCard s={aGradeStudents[0]} km={km} large />
            </motion.div>
            <motion.div className="md:mb-10"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <HonorCard s={aGradeStudents[2]} km={km} />
            </motion.div>
          </div>

          {/* Rows 4 & 5 */}
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="text-center text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#94a3b8" }}>
              {t.honor.honorRecipients}
            </p>
            {aGradeStudents.slice(3).map((s, i) => (
              <motion.div key={s.rank}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <HonorRow s={s} km={km} />
              </motion.div>
            ))}
          </div>

          {/* Congrats */}
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-8 max-w-3xl mx-auto overflow-hidden rounded-2xl">
            {/* Tri-color top bar */}
            <div className="flex h-1">
              <div className="flex-1" style={{ backgroundColor: NAVY }} />
              <div className="flex-1" style={{ backgroundColor: RED }} />
              <div className="flex-1" style={{ backgroundColor: "#fff" }} />
              <div className="flex-1" style={{ backgroundColor: RED }} />
              <div className="flex-1" style={{ backgroundColor: NAVY }} />
            </div>
            <div className="p-5 text-center" style={{ backgroundColor: NAVY }}>
              <p className="font-bold text-white text-sm">{t.honor.congrats}</p>
              <p className="mt-1" style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.82rem" }}>{t.honor.congratsSub}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="py-24" style={{ backgroundColor: LIGHT }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <EyebrowLabel>{t.leadership.eyebrow}</EyebrowLabel>
            <h2 style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.3rem)", fontWeight: 900, color: "#0f172a",
              letterSpacing: "-0.025em" }}>{t.leadership.title}</h2>
            <p className="mt-2 max-w-md mx-auto" style={{ color: "#64748b", fontSize: "0.9rem" }}>{t.leadership.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                className="bg-white rounded-2xl overflow-hidden group"
                style={{ borderTop: `3px solid ${p.accent}`, boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
                <div className="relative overflow-hidden" style={{ height: "255px" }}>
                  <ImageWithFallback src={p.image} alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)" }} />
                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: p.accent, fontSize: "0.7rem" }}>
                    {km ? `ចាប់ ${p.since}` : `Since ${p.since}`}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-bold text-white text-sm">{p.name}</p>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.75rem", marginTop: "2px" }}>
                      {km ? p.titleKm : p.title}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.40)", fontSize: "0.68rem", marginTop: "1px" }}>{p.education}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-2.5">
                    <Quote className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: p.accent, opacity: 0.6 }} />
                    <p className="italic leading-relaxed" style={{ color: "#64748b", fontSize: "0.83rem" }}>
                      "{km ? p.quoteKm : p.quote}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/faculty"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold border-2 transition-all hover:bg-blue-50"
              style={{ borderColor: NAVY, color: NAVY }}>
              {t.leadership.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── NEWS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <EyebrowLabel>{t.news.eyebrow}</EyebrowLabel>
              <h2 style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.3rem)", fontWeight: 900, color: "#0f172a",
                letterSpacing: "-0.025em" }}>{t.news.title}</h2>
            </div>
            <Link to="/news" className="hidden md:flex items-center gap-1.5 text-sm font-bold transition-all hover:opacity-70"
              style={{ color: RED }}>
              {t.news.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {newsItems.map((item, i) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                className="bg-white rounded-2xl overflow-hidden group"
                style={{ border: "1px solid #e8edf5", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback src={item.image} alt={km ? item.titleKm : item.titleEn}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: item.catColor }}>
                      {km ? item.catKm : item.catEn}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 mb-3" style={{ color: "#94a3b8" }}>
                    <Calendar className="w-3 h-3" />
                    <span style={{ fontSize: "0.72rem" }}>{km ? item.dateKm : item.date}</span>
                  </div>
                  <h3 className="font-semibold leading-snug mb-4" style={{ color: "#0f172a", fontSize: "0.88rem" }}>
                    {km ? item.titleKm : item.titleEn}
                  </h3>
                  <div className="pt-3" style={{ borderTop: "1px solid #f1f5f9" }}>
                    <Link to="/news"
                      className="inline-flex items-center gap-1.5 text-xs font-bold transition-all hover:opacity-70"
                      style={{ color: RED }}>
                      {t.news.readMore} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className="py-24" style={{ backgroundColor: LIGHT }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <EyebrowLabel>{t.gallery.eyebrow}</EyebrowLabel>
              <h2 style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.3rem)", fontWeight: 900, color: "#0f172a",
                letterSpacing: "-0.025em" }}>{t.gallery.title}</h2>
            </div>
            <Link to="/gallery"
              className="hidden md:flex items-center gap-1.5 text-sm font-bold transition-all hover:opacity-70"
              style={{ color: NAVY }}>
              {t.gallery.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[165px] gap-3">
            {[
              { src: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", alt: "Teaching",    span: "col-span-2 row-span-2" },
              { src: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", alt: "Library" },
              { src: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", alt: "Computer Lab" },
              { src: "https://images.unsplash.com/photo-1771257808250-fa5fbffa8d54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", alt: "Events" },
              { src: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400", alt: "Graduation" },
            ].map((p, i) => (
              <motion.div key={p.alt}
                initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className={`rounded-2xl overflow-hidden group ${p.span || ""}`}>
                <ImageWithFallback src={p.src} alt={p.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-0 overflow-hidden">
        {/* Tri-stripe header */}
        <div className="flex h-1.5">
          <div className="flex-1" style={{ backgroundColor: NAVY }} />
          <div className="flex-1" style={{ backgroundColor: RED }} />
          <div className="flex-1" style={{ backgroundColor: "#fff" }} />
          <div className="flex-1" style={{ backgroundColor: RED }} />
          <div className="flex-1" style={{ backgroundColor: NAVY }} />
        </div>

        <div className="grid md:grid-cols-2">
          {/* Navy left */}
          <div className="py-20 px-10 md:px-16" style={{ backgroundColor: NAVY }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <EyebrowLabel light>{km ? "ព្រះរាជាណាចក្រកម្ពុជា" : "Kingdom of Cambodia"}</EyebrowLabel>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 900, color: "#fff",
                lineHeight: 1.12, letterSpacing: "-0.025em" }}>
                {t.cta.title}
              </h2>
              <p className="mt-4 leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.93rem" }}>
                {t.cta.subtitle}
              </p>
              <div className="flex items-center gap-2 mb-2 text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
                <MapPin className="w-3 h-3" />
                {km ? "ភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា" : "Phnom Penh, Kingdom of Cambodia"}
              </div>
            </motion.div>
          </div>

          {/* Red right */}
          <div className="py-20 px-10 md:px-16 flex flex-col justify-center" style={{ backgroundColor: RED }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <p className="font-bold text-white mb-2" style={{ fontSize: "1.1rem" }}>
                {km ? "ចូលរៀននៅវិទ្យាល័យអង្គរ" : "Join Angroka High School"}
              </p>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.88rem", marginBottom: "28px" }}>
                {km ? "ឆ្នាំសិក្សា ២០២៦–២០២៧ · ចាប់ទទួលពាក្យ" : "Academic Year 2026–2027 · Now Accepting Applications"}
              </p>
              <div className="flex flex-col gap-3">
                <Link to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: "rgba(0,0,0,0.28)", border: "2px solid rgba(255,255,255,0.55)" }}>
                  {t.cta.apply}
                </Link>
                <Link to="/about"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 transition-all hover:bg-white/18">
                  {t.cta.learnMore}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ─── HONOR CARD ─── */
function HonorCard({ s, km, large = false }: { s: typeof aGradeStudents[0]; km: boolean; large?: boolean }) {
  const Ico = s.rank === 1 ? Crown : s.rank <= 3 ? Medal : Star;
  const sz  = large ? 100 : 80;
  const lbl = km ? s.labelKm : s.label;
  const qte = km ? s.quoteKm : s.quote;

  return (
    <div className="bg-white rounded-2xl overflow-hidden flex flex-col h-full"
      style={{ border: "1px solid #e8edf5", boxShadow: large ? "0 16px 48px rgba(0,0,0,0.10)" : "0 4px 20px rgba(0,0,0,0.06)" }}>
      <div style={{ height: "3px", background: s.bar }} />
      <div className="flex flex-col items-center px-5 pt-6 pb-4">
        <div className="relative">
          <div className="rounded-full overflow-hidden"
            style={{ width: sz, height: sz, boxShadow: `0 0 0 3px white, 0 0 0 5px ${s.ring}` }}>
            <ImageWithFallback src={s.image} alt={s.name} className="w-full h-full object-cover object-top" />
          </div>
          <div className="absolute -bottom-2 -right-1 w-6 h-6 rounded-full flex items-center justify-center shadow"
            style={{ background: s.bar }}>
            <Ico className="w-3 h-3 text-white" fill="white" />
          </div>
        </div>
        <div className="mt-4 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
          style={{ background: s.bar }}>
          {s.rlabel} · {lbl}
        </div>
        <p className="mt-3 font-bold text-center" style={{ color: "#0f172a", fontSize: large ? "1rem" : "0.87rem" }}>{s.name}</p>
        <div className="flex items-center gap-1.5 mt-2 flex-wrap justify-center">
          <span className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: "#f1f5f9", color: "#475569" }}>{s.stream}</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ backgroundColor: NAVY }}>{s.score}</span>
        </div>
      </div>
      <div className="mx-4 mb-4 rounded-xl p-3 flex-1" style={{ backgroundColor: "#f8fafc" }}>
        <Quote className="w-3 h-3 mb-1" style={{ color: "#94a3b8" }} />
        <p className="italic leading-relaxed" style={{ color: "#64748b", fontSize: "0.78rem" }}>"{qte}"</p>
      </div>
    </div>
  );
}

/* ─── HONOR ROW ─── */
function HonorRow({ s, km }: { s: typeof aGradeStudents[0]; km: boolean }) {
  const lbl = km ? s.labelKm : s.label;
  const qte = km ? s.quoteKm : s.quote;
  return (
    <div className="bg-white rounded-xl flex items-center gap-4 p-4"
      style={{ border: "1px solid #e8edf5", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
      <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-black text-white"
        style={{ background: s.bar }}>{s.rlabel}</div>
      <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0"
        style={{ boxShadow: `0 0 0 2px ${s.ring}` }}>
        <ImageWithFallback src={s.image} alt={s.name} className="w-full h-full object-cover object-top" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm truncate" style={{ color: "#0f172a" }}>{s.name}</p>
        <p style={{ color: "#94a3b8", fontSize: "0.72rem", marginTop: "1px" }}>{s.stream} — {s.score}</p>
      </div>
      <p className="hidden md:block italic text-right max-w-[200px]"
        style={{ color: "#94a3b8", fontSize: "0.75rem" }}>"{qte}"</p>
      <div className="flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-bold text-white"
        style={{ background: s.bar }}>{lbl}</div>
    </div>
  );
}

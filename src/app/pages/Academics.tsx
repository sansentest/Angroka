import { motion } from "motion/react";
import { Link } from "react-router";
import {
  ChevronRight, BookOpen, FlaskConical, Globe, Calculator, Palette, Cpu, Dumbbell,
  GraduationCap, Briefcase, ArrowRight, CheckCircle, Clock, Users, Award, Landmark,
} from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";

/* ─────────────── SCHOOL PATHWAYS DATA ─────────────── */
const pathways = [
  {
    id: "academic",
    icon: GraduationCap,
    title: "Academic Pathway",
    subtitle: "National Curriculum",
    color: "#003580",
    accentBg: "#f0f4ff",
    borderColor: "#003580",
    entry: "Grade 7",
    duration: "6 Years",
    certificate: "National Baccalaureate (Bac II)",
    certificateBg: "#003580",
    description:
      "Follow Cambodia's standard national curriculum from Grade 7 through Grade 12. Choose between Sciences or Social Sciences streams and sit the National Baccalaureate to advance to university.",
    stages: [
      { range: "Grade 7 – 9", name: "Lower Secondary", detail: "Core foundation in all subjects" },
      { range: "Grade 10 – 11", name: "Upper Secondary I", detail: "Sciences or Social Sciences stream" },
      { range: "Grade 12", name: "Upper Secondary II", detail: "Exam preparation · National Bac II" },
    ],
    streams: ["Sciences Stream", "Social Sciences Stream"],
    students: "~1,500 students",
  },
  {
    id: "vocational",
    icon: Briefcase,
    title: "Vocational Pathway",
    subtitle: "Technical & Career Skills",
    color: "#C8A951",
    accentBg: "#fffbf0",
    borderColor: "#C8A951",
    entry: "Grade 9 or Grade 10",
    duration: "3 Years",
    certificate: "Vocational Skill Certificate",
    certificateBg: "#C8A951",
    description:
      "Students who complete Grade 9 or Grade 10 may transition into our 3-year Vocational Program. Gain hands-on technical skills for immediate employment or further vocational study.",
    stages: [
      { range: "Year 1", name: "Foundation Skills", detail: "Core technical knowledge & life skills" },
      { range: "Year 2", name: "Specialization", detail: "Trade-specific workshops & practice" },
      { range: "Year 3", name: "Advanced & Internship", detail: "Real-world projects · certification" },
    ],
    streams: ["ICT & Technology", "Hospitality & Tourism", "Electrical Engineering", "Business & Commerce"],
    students: "~300 students",
  },
];

/* ─────────────── VOCATIONAL TRACKS ─────────────── */
const vocationalTracks = [
  {
    icon: Cpu,
    name: "ICT & Technology",
    desc: "Computer repair, web design, digital systems, and network fundamentals.",
    color: "#003580",
  },
  {
    icon: Globe,
    name: "Hospitality & Tourism",
    desc: "Hotel operations, restaurant service, customer relations, and tourism management.",
    color: "#C8A951",
  },
  {
    icon: Award,
    name: "Electrical Engineering",
    desc: "Wiring, circuit systems, electrical installation, and safety standards.",
    color: "#003580",
  },
  {
    icon: Briefcase,
    name: "Business & Commerce",
    desc: "Accounting basics, business communication, marketing, and entrepreneurship.",
    color: "#C8A951",
  },
];

/* ─────────────── DEPARTMENTS ─────────────── */
const departments = [
  {
    icon: BookOpen,
    name: "Khmer Language & Literature",
    description: "Comprehensive study of Cambodian language, literature, poetry, and national heritage. Students develop strong reading, writing, and communication skills in their mother tongue.",
    subjects: ["Khmer Grammar", "Cambodian Literature", "Poetry & Prose", "Essay Writing"],
    color: "#003580",
  },
  {
    icon: Calculator,
    name: "Mathematics",
    description: "Rigorous mathematical training covering algebra, geometry, trigonometry, and statistics to build analytical and problem-solving skills.",
    subjects: ["Algebra", "Geometry", "Statistics", "Calculus"],
    color: "#C8A951",
  },
  {
    icon: FlaskConical,
    name: "Sciences",
    description: "Hands-on laboratory experiences in Physics, Chemistry, and Biology preparing students for science-based university programs.",
    subjects: ["Physics", "Chemistry", "Biology", "Earth Science"],
    color: "#003580",
  },
  {
    icon: Globe,
    name: "Foreign Languages",
    description: "Multilingual education in English and French to open doors to international opportunities and global communication.",
    subjects: ["English Language", "French Language", "Speaking & Listening", "Business English"],
    color: "#C8A951",
  },
  {
    icon: Cpu,
    name: "ICT & Technology",
    description: "Modern computer science curriculum with coding, digital literacy, and information technology to prepare students for the digital economy.",
    subjects: ["Computer Science", "Programming Basics", "Digital Literacy", "Microsoft Office"],
    color: "#003580",
  },
  {
    icon: Landmark,
    name: "Social Studies & History",
    description: "In-depth study of Cambodian and world history, geography, civics, and economics to build informed and responsible citizens.",
    subjects: ["Cambodian History", "World Geography", "Civics", "Economics"],
    color: "#C8A951",
  },
  {
    icon: Palette,
    name: "Arts & Culture",
    description: "Preservation and celebration of Cambodian cultural identity through visual arts, traditional crafts, and cultural appreciation.",
    subjects: ["Visual Arts", "Traditional Crafts", "Cultural Studies", "Drawing & Design"],
    color: "#003580",
  },
  {
    icon: Dumbbell,
    name: "Physical Education",
    description: "Comprehensive physical education program promoting health, teamwork, and sportsmanship through various sports activities.",
    subjects: ["Team Sports", "Athletics", "Health Education", "Traditional Games"],
    color: "#C8A951",
  },
];

/* ─────────────── PATHWAY CARD ─────────────── */
function PathwayCard({ pathway, index }: { pathway: typeof pathways[0]; index: number }) {
  const Icon = pathway.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, type: "spring", stiffness: 80 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg border-0"
      style={{ boxShadow: `0 2px 0 0 ${pathway.color}, 0 8px 40px rgba(0,0,0,0.08)` }}
    >
      {/* Header */}
      <div className="p-7 pb-5" style={{ backgroundColor: pathway.accentBg }}>
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
            style={{ backgroundColor: pathway.color }}
          >
            <Icon className="w-7 h-7 text-white" />
          </div>
          <div className="text-right">
            <div
              className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
              style={{ backgroundColor: pathway.color, color: "white" }}
            >
              {pathway.entry}
            </div>
            <p className="text-xs text-gray-400 mt-1">Entry point</p>
          </div>
        </div>

        <h3 className="font-black mb-1" style={{ color: pathway.color, fontSize: "1.3rem" }}>
          {pathway.title}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{pathway.subtitle}</p>

        {/* Quick info */}
        <div className="flex gap-4 mt-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5" style={{ color: pathway.color }} />
            {pathway.duration}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Users className="w-3.5 h-3.5" style={{ color: pathway.color }} />
            {pathway.students}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-7 pt-5">
        <p className="text-gray-500 text-sm leading-relaxed mb-6">{pathway.description}</p>

        {/* Stages */}
        <div className="space-y-3 mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Study Stages</p>
          {pathway.stages.map((stage, i) => (
            <div key={stage.range} className="flex gap-3">
              {/* Step indicator */}
              <div className="flex flex-col items-center">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-black shadow-sm"
                  style={{ backgroundColor: pathway.color }}
                >
                  {i + 1}
                </div>
                {i < pathway.stages.length - 1 && (
                  <div className="w-px flex-1 my-1" style={{ backgroundColor: pathway.color, opacity: 0.2 }} />
                )}
              </div>
              <div className="pb-3">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className="text-xs font-black uppercase tracking-wider"
                    style={{ color: pathway.color }}
                  >
                    {stage.range}
                  </span>
                  <span className="text-gray-700 text-xs font-semibold">{stage.name}</span>
                </div>
                <p className="text-gray-400 text-xs">{stage.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Streams/tracks */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Available Tracks</p>
          <div className="flex flex-wrap gap-2">
            {pathway.streams.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: pathway.accentBg, color: pathway.color, border: `1px solid ${pathway.color}22` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Certificate badge */}
        <div
          className="mt-6 flex items-center gap-3 p-3 rounded-2xl"
          style={{ backgroundColor: pathway.accentBg }}
        >
          <GraduationCap className="w-5 h-5 flex-shrink-0" style={{ color: pathway.color }} />
          <div>
            <p className="text-xs text-gray-400">Upon completion</p>
            <p className="text-xs font-bold" style={{ color: pathway.color }}>{pathway.certificate}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────── VOCATIONAL TRACK CARD ─────────────── */
function VocationalCard({ track, index }: { track: typeof vocationalTracks[0]; index: number }) {
  const Icon = track.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,53,128,0.12)" }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-300"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shadow-sm"
        style={{ backgroundColor: track.color }}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h4 className="font-bold mb-2" style={{ color: "#003580" }}>{track.name}</h4>
      <p className="text-gray-500 text-sm leading-relaxed">{track.desc}</p>
      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold" style={{ color: track.color }}>
        <CheckCircle className="w-3.5 h-3.5" />
        3-year program · Ministry certified
      </div>
    </motion.div>
  );
}

/* ─────────────── PAGE ─────────────── */
export function Academics() {
  return (
    <div>
      {/* Page Header */}
      <div style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Academics</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>Academics</h1>
          <p className="mt-2 max-w-xl" style={{ color: "rgba(255,255,255,0.65)" }}>
            Comprehensive programs aligned with the Ministry of Education, Youth and Sport national curriculum — offering both Academic and Vocational pathways.
          </p>
        </div>
      </div>

      {/* ── SCHOOL PATHWAYS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Educational Structure
            </span>
            <h2 className="mt-2 mb-3" style={{ fontSize: "2rem", fontWeight: 800, color: "#003580" }}>
              Two Pathways, One Future
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              Angroka High School offers a structured dual-pathway system. Students follow either the
              standard <strong>Academic Path</strong> (Grade 7–12) or transition into the
              <strong> Vocational Path</strong> at Grade 9 or 10 for a 3-year practical skills program —
              both recognized by the Ministry of Education, Youth and Sport.
            </p>
          </motion.div>

          {/* Entry point visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-10 rounded-2xl p-5 flex items-center gap-4"
            style={{ background: "linear-gradient(135deg, #001f4d, #003580)", border: "1px solid rgba(200,169,81,0.25)" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "rgba(200,169,81,0.2)", border: "1px solid rgba(200,169,81,0.4)" }}
            >
              <ArrowRight className="w-5 h-5" style={{ color: "#C8A951" }} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Pathway Decision Point: Grade 9 or Grade 10</p>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.65)" }}>
                After completing Grade 9 or Grade 10, students may continue in the Academic Pathway
                or choose to enroll in the Vocational Program. Both pathways lead to recognized certificates.
              </p>
            </div>
          </motion.div>

          {/* Pathway cards side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pathways.map((p, i) => (
              <PathwayCard key={p.id} pathway={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── VOCATIONAL PROGRAM DETAIL ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#C8A951" }}>
                Career-Ready Skills
              </span>
              <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 800, color: "#003580" }}>
                Vocational Program
              </h2>
              <p className="text-gray-500 mt-2 max-w-xl text-sm leading-relaxed">
                Our 3-year vocational program accepts students from Grade 9 or Grade 10 and equips them
                with practical, industry-aligned skills through workshops, real projects, and internships.
              </p>
            </div>

            {/* Key facts */}
            <div className="flex flex-wrap gap-3 md:flex-nowrap">
              {[
                { icon: Clock, label: "3 Years", sub: "Duration" },
                { icon: Users, label: "Grade 9–10", sub: "Entry" },
                { icon: Award, label: "Ministry", sub: "Certified" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl border"
                  style={{ borderColor: "#C8A951", backgroundColor: "#fffbf0" }}
                >
                  <fact.icon className="w-4 h-4 flex-shrink-0" style={{ color: "#C8A951" }} />
                  <div>
                    <p className="text-sm font-black" style={{ color: "#003580" }}>{fact.label}</p>
                    <p className="text-xs text-gray-400">{fact.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Track cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vocationalTracks.map((track, i) => (
              <VocationalCard key={track.name} track={track} index={i} />
            ))}
          </div>

          {/* 3-Year roadmap */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 rounded-3xl p-8 overflow-hidden"
            style={{ background: "linear-gradient(135deg, #001f4d, #003580)" }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-6 text-center"
              style={{ color: "#C8A951" }}
            >
              3-Year Vocational Roadmap
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 relative">
              {/* Connector line (desktop) */}
              <div
                className="absolute hidden md:block top-8 left-1/6 right-1/6 h-0.5 opacity-30"
                style={{ backgroundColor: "#C8A951" }}
              />
              {[
                {
                  year: "Year 1",
                  label: "Foundation",
                  items: ["Core technical knowledge", "Life & career skills", "Safety & workshop basics"],
                },
                {
                  year: "Year 2",
                  label: "Specialization",
                  items: ["Track-specific workshops", "Group projects", "Supplier & industry visits"],
                },
                {
                  year: "Year 3",
                  label: "Advanced & Internship",
                  items: ["Real workplace internship", "Advanced technique practice", "Ministry certification exam"],
                },
              ].map((yr, i) => (
                <motion.div
                  key={yr.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center px-4"
                >
                  {/* Year circle */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-3 shadow-lg relative z-10"
                    style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
                  >
                    <span className="text-white font-black text-xs leading-tight text-center">{yr.year}</span>
                  </div>
                  <p className="text-white font-black mb-3" style={{ fontSize: "0.95rem" }}>{yr.label}</p>
                  <ul className="space-y-1.5">
                    {yr.items.map((item) => (
                      <li key={item} className="flex items-start gap-1.5 text-left">
                        <CheckCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#C8A951" }} />
                        <span className="text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Certificate outcome */}
            <div
              className="mt-8 flex items-center justify-center gap-3 px-6 py-4 rounded-2xl mx-auto max-w-md"
              style={{ backgroundColor: "rgba(200,169,81,0.15)", border: "1px solid rgba(200,169,81,0.35)" }}
            >
              <GraduationCap className="w-5 h-5 flex-shrink-0" style={{ color: "#C8A951" }} />
              <p className="text-sm text-white">
                Graduates receive a{" "}
                <span style={{ color: "#C8A951", fontWeight: 700 }}>Ministry-Certified Vocational Skill Certificate</span>{" "}
                recognized for employment and further study.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ACADEMIC DEPARTMENTS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Academic Departments
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 800, color: "#003580" }}>
              Subject Departments
            </h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm">
              Our curriculum covers all subjects required by the national standard set by the Ministry of Education, Youth and Sport.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 4) * 0.1 }}
                whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(0,53,128,0.10)" }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-5 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: dept.color }}
                >
                  <dept.icon className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold mb-1.5" style={{ color: "#003580" }}>{dept.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">{dept.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: dept.color === "#003580" ? "#f0f4ff" : "#fffbf0",
                          color: dept.color,
                        }}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Infrastructure
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 800, color: "#003580" }}>
              Our Facilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                image: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                title: "Science Laboratory",
                desc: "Fully-equipped lab for Physics, Chemistry, and Biology experiments.",
              },
              {
                image: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                title: "School Library",
                desc: "Extensive collection of textbooks, reference books, and digital resources.",
              },
              {
                image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                title: "Computer Laboratory",
                desc: "Modern computers with internet access for ICT and programming classes.",
              },
            ].map((facility, i) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-md border border-gray-100 group"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-bold mb-1" style={{ color: "#003580" }}>{facility.title}</h3>
                  <p className="text-gray-500 text-sm">{facility.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXAM INFO ── */}
      <section style={{ backgroundColor: "#003580" }} className="py-14">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="mb-4" style={{ fontSize: "1.8rem", fontWeight: 700 }}>
            National Examination Preparation
          </h2>
          <p className="mb-8 leading-relaxed max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
            We prepare all Grade 12 students for the National Baccalaureate Examination (Bac II) through intensive review programs, mock exams, and dedicated tutoring sessions under our experienced teaching staff.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "98%", label: "Pass Rate" },
              { value: "85%", label: "High Distinction" },
              { value: "100+", label: "University Placements" },
              { value: "5★", label: "Ministry Rating" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05 }}
                className="rounded-xl p-4"
                style={{ backgroundColor: "rgba(200,169,81,0.15)", border: "1px solid rgba(200,169,81,0.3)" }}
              >
                <p className="text-2xl font-bold" style={{ color: "#C8A951" }}>{stat.value}</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
            >
              Enroll Today <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

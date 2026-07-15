import { motion } from "motion/react";
import { Link } from "react-router";
import { Target, Eye, Heart, Award, BookOpen, Users, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";

const values = [
  { icon: Target, title: "Excellence", desc: "We strive for the highest academic and personal standards in everything we do." },
  { icon: Heart, title: "Integrity", desc: "We promote honesty, ethical behavior, and respect for all members of our community." },
  { icon: Users, title: "Community", desc: "We build strong relationships between students, families, and the wider Cambodian society." },
  { icon: BookOpen, title: "Innovation", desc: "We embrace modern teaching methods and technology to enhance the learning experience." },
];

const milestones = [
  { year: "1996", event: "School established under Ministry of Education, Youth and Sport" },
  { year: "2000", event: "First major expansion — new classrooms and science laboratory" },
  { year: "2005", event: "Awarded Best Public High School in Phnom Penh Province" },
  { year: "2010", event: "Introduction of computer laboratory and ICT programs" },
  { year: "2015", event: "Partnership with national universities for student guidance" },
  { year: "2020", event: "Launch of online learning platform during COVID-19 pandemic" },
  { year: "2024", event: "New modern library and multi-purpose hall opened" },
  { year: "2026", event: "Celebrating 30 years of academic excellence" },
];

export function About() {
  return (
    <div>
      {/* Page Header */}
      <div style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">About Us</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>About Angroka High School</h1>
          <p className="mt-2 max-w-xl" style={{ color: "rgba(255,255,255,0.65)" }}>
            A dynamic educational institution providing knowledge, skills, and virtues — serving Cambodia since 1996.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-8 border-l-4"
              style={{ backgroundColor: "#f0f4ff", borderLeftColor: "#003580" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8" style={{ color: "#003580" }} />
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#003580" }}>Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide a high-quality, inclusive, and holistic education that empowers every student to reach their full potential, become responsible citizens, and contribute positively to the development of Cambodia and the world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-8 border-l-4"
              style={{ backgroundColor: "#fffbf0", borderLeftColor: "#C8A951" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-8 h-8" style={{ color: "#C8A951" }} />
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#003580" }}>Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be the leading public high school in Cambodia, recognized for producing graduates who are academically excellent, morally upright, culturally proud, and globally competitive — ready to lead Cambodia into a prosperous future.
              </p>
            </motion.div>
          </div>

          {/* History */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
                Our Journey
              </span>
              <h2 className="mt-2 mb-6" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
                A Rich History of Excellence
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 1996, Preah Ang Duong High School has grown from a small institution with a handful of classrooms into one of Phnom Penh's most respected public secondary schools, serving over 2,500 students annually.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Operating under the Ministry of Education, Youth and Sport, we follow the national curriculum while continuously enhancing our programs to meet international standards and prepare students for the demands of the 21st century.
              </p>
              <div className="flex gap-6">
                <div>
                  <p className="text-3xl font-bold" style={{ color: "#003580" }}>30+</p>
                  <p className="text-sm text-gray-500">Years of Service</p>
                </div>
                <div>
                  <p className="text-3xl font-bold" style={{ color: "#003580" }}>50,000+</p>
                  <p className="text-sm text-gray-500">Alumni Worldwide</p>
                </div>
                <div>
                  <p className="text-3xl font-bold" style={{ color: "#003580" }}>120+</p>
                  <p className="text-sm text-gray-500">Staff Members</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="School History"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              What We Stand For
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "#003580" }}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#003580" }}>{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Key Milestones
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
              School Timeline
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5" style={{ backgroundColor: "#003580", opacity: 0.2 }} />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center gap-6 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div
                      className="inline-block rounded-xl p-4 shadow-sm"
                      style={{ backgroundColor: index % 2 === 0 ? "#f0f4ff" : "#fffbf0" }}
                    >
                      <p className="text-gray-700 text-sm">{milestone.event}</p>
                    </div>
                  </div>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 z-10"
                    style={{ backgroundColor: "#003580" }}
                  >
                    {milestone.year.slice(-2)}
                  </div>
                  <div className="flex-1">
                    {index % 2 === 0 && <p className="font-bold" style={{ color: "#C8A951" }}>{milestone.year}</p>}
                    {index % 2 !== 0 && <p className="font-bold text-right" style={{ color: "#C8A951" }}>{milestone.year}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ministry Recognition */}
      <section style={{ backgroundColor: "#003580" }} className="py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Award className="w-12 h-12 mx-auto mb-4" style={{ color: "#C8A951" }} />
          <h2 className="text-white mb-2" style={{ fontSize: "1.6rem", fontWeight: 700 }}>
            Officially Recognized by the Government of Cambodia
          </h2>
          <p className="mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
            We operate under the full supervision and support of the Ministry of Education, Youth and Sport of the Kingdom of Cambodia.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="rounded-xl px-6 py-3" style={{ backgroundColor: "rgba(200,169,81,0.2)", border: "1px solid #C8A951" }}>
              <p className="text-white text-sm">🏫 Registered Public School</p>
            </div>
            <div className="rounded-xl px-6 py-3" style={{ backgroundColor: "rgba(200,169,81,0.2)", border: "1px solid #C8A951" }}>
              <p className="text-white text-sm">📜 National Curriculum Certified</p>
            </div>
            <div className="rounded-xl px-6 py-3" style={{ backgroundColor: "rgba(200,169,81,0.2)", border: "1px solid #C8A951" }}>
              <p className="text-white text-sm">🇰🇭 Ministry Accredited</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

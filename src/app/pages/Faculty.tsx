import { motion } from "motion/react";
import { Link } from "react-router";
import { ChevronRight, Mail, Phone, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";

const leadership = [
  {
    name: "Dr. Sophea Chan",
    title: "School Principal",
    education: "Ph.D. in Education – Royal University of Phnom Penh",
    experience: "25 years",
    bio: "Dr. Sophea Chan has led our school for over 15 years, driving academic excellence and fostering a culture of continuous improvement.",
    image: "https://images.unsplash.com/photo-1603394336952-3628e17d3920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
  {
    name: "Mr. Vuthy Kheng",
    title: "Vice Principal – Academic Affairs",
    education: "Master's in Education Management",
    experience: "18 years",
    bio: "Mr. Vuthy oversees curriculum development and ensures academic standards align with Ministry of Education guidelines.",
    image: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
  {
    name: "Ms. Dara Lim",
    title: "Vice Principal – Student Affairs",
    education: "Master's in Counseling & Education",
    experience: "15 years",
    bio: "Ms. Dara leads student welfare programs, extracurricular activities, and parent engagement initiatives.",
    image: "https://images.unsplash.com/photo-1764645362980-08d8704fd102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
];

const departments = [
  {
    name: "Sciences & Mathematics",
    head: "Mr. Rathana Sok",
    teachers: 18,
    color: "#003580",
    icon: "🔬",
  },
  {
    name: "Khmer Language & Literature",
    head: "Ms. Bopha Meas",
    teachers: 14,
    color: "#C8A951",
    icon: "📖",
  },
  {
    name: "Foreign Languages",
    head: "Mr. David Chen",
    teachers: 16,
    color: "#003580",
    icon: "🌍",
  },
  {
    name: "Social Studies & History",
    head: "Ms. Kunthea Pov",
    teachers: 12,
    color: "#C8A951",
    icon: "🗺️",
  },
  {
    name: "ICT & Technology",
    head: "Mr. Piseth Heng",
    teachers: 10,
    color: "#003580",
    icon: "💻",
  },
  {
    name: "Arts, Music & Physical Education",
    head: "Ms. Sreymom Nget",
    teachers: 12,
    color: "#C8A951",
    icon: "🎨",
  },
];

const teachers = [
  { name: "Mr. Rathana Sok", subject: "Physics", grade: "Grades 10–12", years: "12", image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { name: "Ms. Bopha Meas", subject: "Khmer Literature", grade: "Grades 7–12", years: "15", image: "https://images.unsplash.com/photo-1771257808250-fa5fbffa8d54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { name: "Mr. David Chen", subject: "English Language", grade: "Grades 7–12", years: "10", image: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { name: "Ms. Kunthea Pov", subject: "World History", grade: "Grades 10–12", years: "8", image: "https://images.unsplash.com/photo-1775376723223-7d46d252db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { name: "Mr. Piseth Heng", subject: "Computer Science", grade: "Grades 8–12", years: "7", image: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { name: "Ms. Sreymom Nget", subject: "Visual Arts", grade: "Grades 7–9", years: "9", image: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
];

export function Faculty() {
  return (
    <div>
      {/* Page Header */}
      <div style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Faculty & Staff</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>Faculty & Staff</h1>
          <p className="mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>Meet the dedicated educators shaping our students' futures.</p>
        </div>
      </div>

      {/* School Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Leadership Team
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
              School Administration
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-56 overflow-hidden">
                  <ImageWithFallback
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div
                    className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                    style={{ backgroundColor: "#C8A951" }}
                  >
                    {person.title}
                  </div>
                  <h3 className="font-bold text-lg mb-1" style={{ color: "#003580" }}>{person.name}</h3>
                  <p className="text-gray-500 text-sm mb-3">{person.education}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{person.bio}</p>
                  <div className="flex justify-center gap-1">
                    <BookOpen className="w-4 h-4" style={{ color: "#C8A951" }} />
                    <span className="text-sm text-gray-500">{person.experience} Experience</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Heads */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Academic Departments
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
              Department Overview
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderLeft: `4px solid ${dept.color}` }}
              >
                <div className="text-3xl mb-3">{dept.icon}</div>
                <h3 className="font-bold mb-1" style={{ color: "#003580" }}>{dept.name}</h3>
                <p className="text-sm text-gray-500 mb-1">Head: <span className="font-medium text-gray-700">{dept.head}</span></p>
                <div
                  className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: dept.color }}
                >
                  {dept.teachers} Teachers
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#C8A951" }}>
              Our Educators
            </span>
            <h2 className="mt-2" style={{ fontSize: "2rem", fontWeight: 700, color: "#003580" }}>
              Featured Teachers
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {teachers.map((teacher, index) => (
              <motion.div
                key={teacher.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 border-4" style={{ borderColor: "#003580" }}>
                  <ImageWithFallback
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-bold text-sm" style={{ color: "#003580" }}>{teacher.name}</p>
                <p className="text-xs text-gray-500">{teacher.subject}</p>
                <p className="text-xs" style={{ color: "#C8A951" }}>{teacher.years} yrs exp</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Banner */}
      <section style={{ backgroundColor: "#003580" }} className="py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-white mb-3" style={{ fontSize: "1.8rem", fontWeight: 700 }}>
            Join Our Teaching Team
          </h2>
          <p className="mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
            We are always looking for passionate, dedicated educators to join our school family and help shape Cambodia's next generation.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "#C8A951", color: "#fff" }}
          >
            Contact Us About Openings
          </Link>
        </div>
      </section>
    </div>
  );
}

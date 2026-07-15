import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import {
  ChevronRight, Calendar, ArrowRight, X,
  FileText, Download, Maximize2, ExternalLink, Tag
} from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";

type NewsItem = {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  featured: boolean;
  // PDF or image document - replace these URLs with your actual uploaded file URLs
  documentUrl?: string;
  documentType?: "pdf" | "image";
};

const allNews: NewsItem[] = [
  {
    id: 1,
    title: "National Exam Results 2026: Outstanding Achievement by Our Students",
    date: "April 28, 2026",
    category: "Achievement",
    excerpt: "We are proud to announce that 98% of our Grade 12 students passed the National Baccalaureate Examination, with 85% achieving distinction grades — a new school record.",
    image: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: true,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
  {
    id: 2,
    title: "New Science Laboratory Officially Opened by Ministry Officials",
    date: "April 15, 2026",
    category: "Facility",
    excerpt: "The newly renovated Science Laboratory was officially inaugurated by representatives from the Ministry of Education, Youth and Sport, providing state-of-the-art equipment for our students.",
    image: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: false,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
  {
    id: 3,
    title: "Annual Sports Day 2026: Celebrating Health, Teamwork and School Spirit",
    date: "March 30, 2026",
    category: "Event",
    excerpt: "Over 2,500 students participated in this year's Sports Day, showcasing their athletic talents across football, athletics, badminton, and traditional Khmer games.",
    image: "https://images.unsplash.com/photo-1775376723223-7d46d252db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: false,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1775376723223-7d46d252db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
  {
    id: 4,
    title: "Students Win Provincial Science Competition 2026",
    date: "March 12, 2026",
    category: "Achievement",
    excerpt: "Three of our students took top prizes at the Phnom Penh Provincial Science Competition, demonstrating excellence in Physics and Chemistry.",
    image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: false,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
  {
    id: 5,
    title: "School Library Expansion: 5,000 New Books Added to Collection",
    date: "February 20, 2026",
    category: "Facility",
    excerpt: "Thanks to a generous donation from the Ministry, our school library now boasts over 15,000 titles, including new Khmer and English reference books.",
    image: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: false,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
  {
    id: 6,
    title: "Teacher Training Workshop on Modern Pedagogy Completed",
    date: "February 5, 2026",
    category: "Staff",
    excerpt: "All 120 teaching staff participated in a 3-day professional development workshop on modern teaching techniques and student-centered learning approaches.",
    image: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    featured: false,
    documentType: "image",
    documentUrl: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  },
];

const upcomingEvents = [
  { date: "May 15, 2026", title: "Mid-Term Examinations Begin", type: "Exam", color: "#003580" },
  { date: "June 1, 2026", title: "Khmer New Year Cultural Celebration", type: "Cultural", color: "#C8A951" },
  { date: "June 20, 2026", title: "Parent-Teacher Meeting Day", type: "Meeting", color: "#003580" },
  { date: "July 10, 2026", title: "Science Fair 2026", type: "Competition", color: "#C8A951" },
  { date: "August 5, 2026", title: "Grade 12 Mock National Examination", type: "Exam", color: "#003580" },
  { date: "September 1, 2026", title: "New Academic Year 2026–2027 Opening Ceremony", type: "Ceremony", color: "#C8A951" },
];

const categories = ["All", "Achievement", "Event", "Facility", "Staff"];

const categoryColors: Record<string, string> = {
  Achievement: "#003580",
  Event: "#C8A951",
  Facility: "#0a7c3e",
  Staff: "#7c3a0a",
  All: "#003580",
};

/* ── A4 DOCUMENT VIEWER MODAL ── */
function DocumentModal({ item, onClose }: { item: NewsItem; onClose: () => void }) {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      >
        <motion.div
          className={`relative bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col ${
            fullscreen ? "w-full h-full rounded-none" : "w-full max-w-3xl max-h-[95vh]"
          }`}
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div
            className="flex items-start justify-between p-4 border-b flex-shrink-0"
            style={{ background: "linear-gradient(90deg, #003580, #001f4d)", borderColor: "rgba(200,169,81,0.3)" }}
          >
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: categoryColors[item.category] || "#003580" }}
                >
                  {item.category}
                </span>
                <span className="text-xs flex items-center gap-1 flex-shrink-0" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <Calendar className="w-3 h-3" /> {item.date}
                </span>
              </div>
              <h3 className="text-white font-bold text-sm leading-snug line-clamp-2">{item.title}</h3>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setFullscreen(!fullscreen)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
                title={fullscreen ? "Exit Fullscreen" : "Fullscreen"}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              {item.documentUrl && (
                <a
                  href={item.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* A4 Document Viewer Area */}
          <div className="flex-1 overflow-auto bg-gray-100 p-4 flex justify-center">
            {/* A4 paper container (ratio 1:1.4142, standard A4 = 210mm × 297mm) */}
            <div
              className="relative bg-white shadow-xl w-full flex-shrink-0"
              style={{
                maxWidth: "595px",
                minHeight: "842px",
                /* A4 aspect ratio preserved via minHeight */
              }}
            >
              {item.documentType === "pdf" && item.documentUrl ? (
                /* PDF viewer via iframe */
                <iframe
                  src={`${item.documentUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                  title={item.title}
                  className="w-full h-full"
                  style={{ minHeight: "842px", border: "none" }}
                />
              ) : item.documentType === "image" && item.documentUrl ? (
                /* Image viewer in A4 format */
                <div className="w-full h-full flex flex-col">
                  {/* Document Header */}
                  <div
                    className="px-8 py-6 flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #003580, #001f4d)" }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
                      >
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-white font-black text-sm">Angroka High School</p>
                        <p className="text-xs" style={{ color: "#C8A951" }}>Official News & Announcement</p>
                      </div>
                    </div>
                    <div
                      className="h-px w-full mb-3"
                      style={{ background: "linear-gradient(90deg, #C8A951, transparent)" }}
                    />
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>
                      Ministry of Education, Youth and Sport · Phnom Penh, Cambodia
                    </p>
                  </div>

                  {/* Document Content */}
                  <div className="px-8 py-6 flex-1">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                      style={{ backgroundColor: categoryColors[item.category] || "#003580" }}
                    >
                      {item.category}
                    </span>
                    <h2
                      className="mb-2 leading-snug"
                      style={{ color: "#003580", fontSize: "1.1rem", fontWeight: 800 }}
                    >
                      {item.title}
                    </h2>
                    <p className="text-gray-400 text-xs mb-4 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Published: {item.date}
                    </p>
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{item.excerpt}</p>

                    {/* News Image */}
                    <div className="rounded-xl overflow-hidden mb-5 shadow-md">
                      <ImageWithFallback
                        src={item.documentUrl}
                        alt={item.title}
                        className="w-full object-cover"
                        style={{ maxHeight: "320px" }}
                      />
                    </div>

                    <p className="text-gray-500 text-xs leading-relaxed">
                      For more information, please contact the school office at info@angroka.edu.kh or call +855 23 123 456. This document is issued by Angroka High School under the Ministry of Education, Youth and Sport of Cambodia.
                    </p>
                  </div>

                  {/* Document Footer */}
                  <div
                    className="px-8 py-4 flex items-center justify-between flex-shrink-0 border-t"
                    style={{ borderColor: "#e5e7eb" }}
                  >
                    <p className="text-xs text-gray-400">© 2026 Angroka High School</p>
                    <div className="flex items-center gap-1" style={{ color: "#C8A951" }}>
                      <div
                        className="w-5 h-5 rounded flex items-center justify-center text-white text-[8px] font-black"
                        style={{ backgroundColor: "#003580" }}
                      >
                        A
                      </div>
                      <span className="text-xs font-bold text-gray-400">angroka.edu.kh</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Fallback: Upload prompt */
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-4 p-8 text-center">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #003580, #001f4d)" }}
                  >
                    <FileText className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-700 mb-1">Document Not Attached</p>
                    <p className="text-gray-400 text-sm">Upload a PDF or image file for this news article.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div
            className="flex items-center justify-between px-5 py-3 border-t flex-shrink-0 bg-gray-50"
            style={{ borderColor: "#e5e7eb" }}
          >
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Tag className="w-3 h-3" /> {item.category} · {item.date}
            </p>
            <div className="flex items-center gap-2">
              {item.documentUrl && item.documentType === "pdf" && (
                <a
                  href={item.documentUrl}
                  download
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                  style={{ backgroundColor: "#C8A951" }}
                >
                  <Download className="w-3 h-3" /> Download PDF
                </a>
              )}
              <button
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                style={{ backgroundColor: "#003580" }}
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── MAIN NEWS PAGE ── */
export function News() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews =
    activeCategory === "All"
      ? allNews
      : allNews.filter((n) => n.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <div
        style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }}
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">News & Events</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>
            News & Events
          </h1>
          <p className="mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>
            Stay up-to-date with the latest happenings at Angroka High School.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* News List */}
            <div className="lg:col-span-2">
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveCategory(cat)}
                    className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                    style={{
                      backgroundColor: activeCategory === cat ? "#003580" : "white",
                      color: activeCategory === cat ? "white" : "#374151",
                      border: activeCategory === cat ? "2px solid #003580" : "2px solid #e5e7eb",
                    }}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>

              <div className="space-y-5">
                <AnimatePresence mode="popLayout">
                  {filteredNews.map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
                      style={{ border: "1px solid #f0f0f0" }}
                    >
                      <div className="flex flex-col sm:flex-row">
                        {/* Thumbnail */}
                        <div className="sm:w-52 flex-shrink-0 h-48 sm:h-auto overflow-hidden relative">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                          {item.featured && (
                            <div
                              className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black text-white"
                              style={{ backgroundColor: "#C8A951" }}
                            >
                              ⭐ FEATURED
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col justify-between flex-1">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span
                                className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                                style={{ backgroundColor: categoryColors[item.category] || "#003580" }}
                              >
                                {item.category}
                              </span>
                              <span className="text-xs text-gray-400 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> {item.date}
                              </span>
                              {item.documentUrl && (
                                <span
                                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                  style={{ backgroundColor: "#f0f4ff", color: "#003580" }}
                                >
                                  <FileText className="w-3 h-3" />
                                  {item.documentType === "pdf" ? "PDF" : "Document"}
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold mb-2 leading-snug transition-colors" style={{ color: "#1e293b" }}>
                              {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                              {item.excerpt}
                            </p>
                          </div>

                          {/* Read More button */}
                          <motion.button
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedNews(item)}
                            className="mt-4 self-start flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white transition-all duration-200"
                            style={{ background: "linear-gradient(135deg, #003580, #001f4d)" }}
                          >
                            <FileText className="w-3.5 h-3.5" />
                            Read More
                            <ArrowRight className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Sidebar — Upcoming Events */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden sticky top-24">
                <div className="p-5" style={{ backgroundColor: "#003580" }}>
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5" style={{ color: "#C8A951" }} />
                    Upcoming Events
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {upcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="flex gap-3 p-3 rounded-xl hover:shadow-sm transition-shadow"
                      style={{ backgroundColor: "#f8f9ff" }}
                    >
                      <div
                        className="w-1.5 rounded-full flex-shrink-0 self-stretch"
                        style={{ backgroundColor: event.color }}
                      />
                      <div>
                        <p className="text-xs font-bold mb-0.5" style={{ color: event.color }}>
                          {event.date}
                        </p>
                        <p className="text-sm text-gray-700 font-medium leading-snug">{event.title}</p>
                        <span
                          className="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                          style={{ backgroundColor: event.color + "15", color: event.color }}
                        >
                          {event.type}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Upload hint card */}
              <div
                className="mt-5 rounded-2xl p-5"
                style={{
                  background: "linear-gradient(135deg, #003580, #001f4d)",
                  border: "1px solid rgba(200,169,81,0.3)",
                }}
              >
                <FileText className="w-8 h-8 mb-3" style={{ color: "#C8A951" }} />
                <p className="text-white font-bold text-sm mb-1">Upload News Documents</p>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                  Each news article supports PDF or image attachments. Replace the <code className="text-yellow-300">documentUrl</code> field in the news data to link your uploaded files.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Document Viewer Modal */}
      {selectedNews && (
        <DocumentModal item={selectedNews} onClose={() => setSelectedNews(null)} />
      )}
    </div>
  );
}

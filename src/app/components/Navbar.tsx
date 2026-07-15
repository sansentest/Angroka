import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, GraduationCap, Phone, Mail, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../data/translations";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const t = translations[lang].nav;

  const navLinks = [
    { label: t.home,      path: "/" },
    { label: t.about,     path: "/about" },
    { label: t.academics, path: "/academics" },
    { label: t.news,      path: "/news" },
    { label: t.faculty,   path: "/faculty" },
    { label: t.gallery,   path: "/gallery" },
    { label: t.contact,   path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const toggleLang = () => setLang(lang === "en" ? "km" : "en");

  return (
    <>
      {/* ── TOP INFO BAR ── */}
      <div
        className="hidden md:block text-white py-2.5 px-4 text-xs"
        style={{ background: "linear-gradient(90deg, #001f4d 0%, #003580 50%, #001f4d 100%)" }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Phone className="w-3 h-3" style={{ color: "#C8A951" }} />
              {t.phone}
            </a>
            <a href={`mailto:${t.email}`} className="flex items-center gap-1.5 hover:text-yellow-300 transition-colors">
              <Mail className="w-3 h-3" style={{ color: "#C8A951" }} />
              {t.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span style={{ color: "rgba(255,255,255,0.65)" }}>{t.ministry}</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ backgroundColor: "rgba(200,169,81,0.25)", color: "#C8A951" }}>
              <span className="fi fi-kh mr-1" style={{ borderRadius: "2px" }} />
              {t.cambodia}
            </span>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <motion.nav
        className="sticky top-0 z-50 transition-all duration-300"
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,1)",
          boxShadow: scrolled ? "0 4px 30px rgba(0,53,128,0.12)" : "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-[72px]">

            {/* ── LOGO ── */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-[52px] h-[52px] rounded-2xl flex items-center justify-center shadow-md"
                  style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }}
                >
                  <GraduationCap className="text-white w-7 h-7" />
                </motion.div>
                <div
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: "#C8A951" }}
                >
                  <span className="fi fi-kh" style={{ fontSize: "10px" }} />
                </div>
              </div>
              <div className="leading-tight">
                <p
                  className="font-black tracking-tight"
                  style={{ color: "#003580", fontSize: "1.05rem" }}
                >
                  {t.schoolName}
                </p>
                <p className="text-xs font-semibold" style={{ color: "#C8A951" }}>
                  {t.schoolTagline}
                </p>
              </div>
            </Link>

            {/* ── DESKTOP LINKS ── */}
            <div className="hidden lg:flex items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 text-sm font-semibold transition-colors duration-200 group"
                  style={{ color: isActive(link.path) ? "#003580" : "#4b5563" }}
                >
                  <span className="relative z-10 transition-colors" style={{ color: "inherit" }}>
                    {link.label}
                  </span>
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ backgroundColor: "#C8A951" }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <motion.div
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: "rgba(0,53,128,0.05)" }}
                  />
                </Link>
              ))}
            </div>

            {/* ── DESKTOP CTA + LANG TOGGLE ── */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Language Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleLang}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold border transition-all duration-200"
                style={{
                  borderColor: "rgba(0,53,128,0.18)",
                  color: "#003580",
                  backgroundColor: "rgba(0,53,128,0.04)",
                }}
                title={lang === "en" ? "Switch to Khmer" : "Switch to English"}
              >
                <span
                  className={lang === "en" ? "fi fi-gb" : "fi fi-kh"}
                  style={{ borderRadius: "3px", width: "16px", height: "12px" }}
                />
                <span>{lang === "en" ? "EN" : "KH"}</span>
                <span style={{ color: "#94a3b8", fontSize: "0.65rem" }}>|</span>
                <span style={{ color: "#94a3b8" }}>{lang === "en" ? "KH" : "EN"}</span>
              </motion.button>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm transition-shadow hover:shadow-md"
                  style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
                >
                  {t.enroll}
                </Link>
              </motion.div>
            </div>

            {/* ── MOBILE TOGGLE ── */}
            <div className="lg:hidden flex items-center gap-2">
              {/* Mobile language toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleLang}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border"
                style={{
                  borderColor: "rgba(0,53,128,0.18)",
                  color: "#003580",
                  backgroundColor: "rgba(0,53,128,0.04)",
                }}
              >
                <span
                  className={lang === "en" ? "fi fi-gb" : "fi fi-kh"}
                  style={{ borderRadius: "3px", width: "14px", height: "11px" }}
                />
                <span>{lang === "en" ? "EN" : "KH"}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl transition-colors"
                style={{
                  color: "#003580",
                  backgroundColor: isOpen ? "rgba(0,53,128,0.08)" : "transparent",
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* ── ANIMATED PROGRESS BAR ── */}
        <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, #003580, #C8A951, #003580)" }} />

        {/* ── MOBILE MENU ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden bg-white border-t shadow-xl"
              style={{ borderColor: "rgba(0,53,128,0.08)" }}
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                      style={{
                        backgroundColor: isActive(link.path) ? "#003580" : "transparent",
                        color: isActive(link.path) ? "white" : "#374151",
                      }}
                    >
                      {link.label}
                      {isActive(link.path) && (
                        <ChevronUp className="w-4 h-4 opacity-60" />
                      )}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="pt-2"
                >
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-bold text-white text-center shadow"
                    style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
                  >
                    {t.enroll} 🎓
                  </Link>
                </motion.div>

                {/* Mobile contact info */}
                <div className="pt-3 mt-2 border-t border-gray-100 flex justify-center gap-6 text-xs text-gray-500">
                  <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="flex items-center gap-1">
                    <Phone className="w-3 h-3" style={{ color: "#C8A951" }} />
                    {t.phone}
                  </a>
                  <a href={`mailto:${t.email}`} className="flex items-center gap-1">
                    <Mail className="w-3 h-3" style={{ color: "#C8A951" }} />
                    {t.emailShort}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

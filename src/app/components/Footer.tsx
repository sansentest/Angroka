import { Link } from "react-router";
import { GraduationCap, Phone, Mail, Facebook, Youtube, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#001f4d" }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md"
                style={{ background: "linear-gradient(135deg, #C8A951, #a8893a)" }}
              >
                <GraduationCap className="text-white w-7 h-7" />
              </div>
              <div>
                <p className="font-black text-base leading-tight">Angroka</p>
                <p className="text-xs font-semibold" style={{ color: "#C8A951" }}>High School</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              A dynamic educational institution under the Ministry of Education, Youth and Sport, providing students with knowledge, skills, and virtues for a bright future.
            </p>
            <div className="flex gap-3">
              <a href="#" style={{ backgroundColor: "#1877F2" }} className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" style={{ backgroundColor: "#FF0000" }} className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" style={{ backgroundColor: "#003580" }} className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-4 pb-2 border-b" style={{ borderColor: "#C8A951", color: "#C8A951" }}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Academics", path: "/academics" },
                { label: "News & Events", path: "/news" },
                { label: "Faculty & Staff", path: "/faculty" },
                { label: "Photo Gallery", path: "/gallery" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-white transition-colors flex items-center gap-1">
                    <span style={{ color: "#C8A951" }}>›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programs */}
          <div>
            <h3 className="font-bold text-base mb-4 pb-2 border-b" style={{ borderColor: "#C8A951", color: "#C8A951" }}>
              Academic Programs
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {[
                "Sciences & Mathematics",
                "Khmer Language & Literature",
                "Social Studies & History",
                "Foreign Languages",
                "Physical Education",
                "Arts & Culture",
                "ICT & Technology",
              ].map((program) => (
                <li key={program} className="flex items-center gap-1">
                  <span style={{ color: "#C8A951" }}>›</span> {program}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Map */}
          <div>
            <h3 className="font-bold text-base mb-4 pb-2 border-b" style={{ borderColor: "#C8A951", color: "#C8A951" }}>
              Our Location
            </h3>

            {/* Google Maps Embed */}
            <div className="rounded-xl overflow-hidden mb-4 shadow-md" style={{ height: "160px" }}>
              <iframe
                title="Angroka High School Map"
                src="https://maps.google.com/maps?q=Angroka+High+School+Phnom+Penh+Cambodia&t=m&z=15&output=embed&iwloc=near"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex gap-2 items-start">
                <Phone className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#C8A951" }} />
                <span>+855 23 123 456</span>
              </li>
              <li className="flex gap-2 items-start">
                <Mail className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#C8A951" }} />
                <span>info@angroka.edu.kh</span>
              </li>
            </ul>

            <div className="mt-4 p-3 rounded-lg text-xs text-gray-400 border" style={{ borderColor: "rgba(200,169,81,0.3)", backgroundColor: "rgba(200,169,81,0.05)" }}>
              <p className="font-semibold" style={{ color: "#C8A951" }}>Office Hours</p>
              <p>Mon–Fri: 7:00 AM – 5:00 PM</p>
              <p>Sat: 7:00 AM – 12:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-400">
          <p>© 2026 Angroka High School. All rights reserved.</p>
          <p>Under the supervision of the <span style={{ color: "#C8A951" }}>Ministry of Education, Youth and Sport</span> 🇰🇭</p>
        </div>
      </div>
    </footer>
  );
}

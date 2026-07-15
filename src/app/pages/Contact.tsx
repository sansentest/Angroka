import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ChevronRight, MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiry: "general",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "School Address",
      lines: [
        "Angroka High School",
        "Phnom Penh",
        "Kingdom of Cambodia",
      ],
      color: "#003580",
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      lines: ["Office: +855 23 123 456", "Administration: +855 23 123 457", "Emergency: +855 12 345 678"],
      color: "#C8A951",
    },
    {
      icon: Mail,
      title: "Email Addresses",
      lines: ["info@angroka.edu.kh", "principal@angroka.edu.kh", "admissions@angroka.edu.kh"],
      color: "#003580",
    },
    {
      icon: Clock,
      title: "Office Hours",
      lines: ["Monday – Friday: 7:00 AM – 5:00 PM", "Saturday: 7:00 AM – 12:00 PM", "Sunday: Closed"],
      color: "#C8A951",
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Contact Us</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>Contact Us</h1>
          <p className="mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>We're here to help. Reach out to us anytime.</p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: info.color }}
                >
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-3" style={{ color: "#003580" }}>{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line} className="text-sm text-gray-600 mb-1">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              {!submitted ? (
                <>
                  <h2 className="mb-2" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#003580" }}>
                    Send Us a Message
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">
                    Fill out the form below and we'll get back to you within 1–2 business days.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{
                            borderColor: "#e5e7eb",
                            focusRingColor: "#003580",
                          }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+855 xx xxx xxx"
                          className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{ borderColor: "#e5e7eb" }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#e5e7eb" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
                      <select
                        name="inquiry"
                        value={formData.inquiry}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 bg-white"
                        style={{ borderColor: "#e5e7eb" }}
                      >
                        <option value="general">General Inquiry</option>
                        <option value="admissions">Admissions / Enrollment</option>
                        <option value="academics">Academic Programs</option>
                        <option value="fee">Fees & Scholarships</option>
                        <option value="careers">Career Opportunities</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Message subject"
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: "#e5e7eb" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 resize-none"
                        style={{ borderColor: "#e5e7eb" }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90"
                      style={{ backgroundColor: "#003580" }}
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: "#22c55e" }} />
                  <h3 className="mb-2" style={{ fontSize: "1.4rem", fontWeight: 700, color: "#003580" }}>
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Thank you for contacting us. We will respond within 1–2 business days.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", subject: "", message: "", inquiry: "general" }); }}
                    className="px-6 py-2.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#003580" }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>

            {/* Map + Additional Info */}
            <div className="space-y-6">
              {/* Google Maps Embed */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4 border-b" style={{ borderColor: "#e5e7eb" }}>
                  <p className="font-bold text-sm" style={{ color: "#003580" }}>📍 Angroka High School — Phnom Penh</p>
                </div>
                <div style={{ height: "360px" }}>
                  <iframe
                    title="Angroka High School Location"
                    src="https://maps.google.com/maps?q=Angroka+High+School+Phnom+Penh+Cambodia&t=m&z=15&output=embed&iwloc=near"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-3 text-center">
                  <a
                    href="https://www.google.com/maps/search/Angroka+High+School+Phnom+Penh+Cambodia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold px-4 py-2 rounded-full text-white"
                    style={{ backgroundColor: "#003580" }}
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>

              {/* Enrollment Info */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="font-bold mb-4" style={{ color: "#003580", fontSize: "1.1rem" }}>
                  📋 Enrollment Information
                </h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <span style={{ color: "#C8A951" }}>▶</span>
                    <p><strong>Enrollment Period:</strong> July – August each year</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span style={{ color: "#C8A951" }}>▶</span>
                    <p><strong>Required Documents:</strong> Birth certificate, previous school report, national ID</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span style={{ color: "#C8A951" }}>▶</span>
                    <p><strong>Eligibility:</strong> Students who have completed Grade 6 (for Grade 7 entry)</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span style={{ color: "#C8A951" }}>▶</span>
                    <p><strong>School Fees:</strong> Public school — nominal fee as per Ministry guidelines</p>
                  </div>
                </div>
              </div>

              {/* Ministry Link */}
              <div
                className="rounded-2xl p-5 text-center"
                style={{ backgroundColor: "#f0f4ff", border: "1px solid #003580" }}
              >
                <p className="text-sm font-bold mb-1" style={{ color: "#003580" }}>
                  🇰🇭 Ministry of Education, Youth and Sport
                </p>
                <p className="text-xs text-gray-500 mb-3">For national education policies and announcements</p>
                <a
                  href="https://www.moeys.gov.kh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold px-4 py-2 rounded-full text-white inline-block"
                  style={{ backgroundColor: "#003580" }}
                >
                  Visit MOEYS Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

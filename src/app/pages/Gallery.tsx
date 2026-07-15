import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { ChevronRight, X, ZoomIn } from "lucide-react";
import { ImageWithFallback } from "../components/ImageWithFallback";

const categories = ["All", "Classrooms", "Events", "Sports", "Facilities", "Graduation"];

const photos = [
  { id: 1, src: "https://images.unsplash.com/photo-1764645362980-08d8704fd102?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", alt: "Students in Classroom", category: "Classrooms", span: "col-span-2 row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "Teacher Teaching", category: "Classrooms" },
  { id: 3, src: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "Graduation Ceremony", category: "Graduation" },
  { id: 4, src: "https://images.unsplash.com/photo-1775376723223-7d46d252db40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "Sports Day", category: "Sports", span: "col-span-2" },
  { id: 5, src: "https://images.unsplash.com/photo-1758685734153-132c8620c1bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "Science Lab", category: "Facilities" },
  { id: 6, src: "https://images.unsplash.com/photo-1602114324193-e1c1b41dcde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "School Library", category: "Facilities" },
  { id: 7, src: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "Computer Lab", category: "Facilities", span: "col-span-2" },
  { id: 8, src: "https://images.unsplash.com/photo-1771257808250-fa5fbffa8d54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "School Event", category: "Events" },
  { id: 9, src: "https://images.unsplash.com/photo-1650375684296-b03c06cfda4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", alt: "School Building", category: "Facilities", span: "col-span-2" },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof photos)[0] | null>(null);

  const filtered = activeCategory === "All"
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <div style={{ background: "linear-gradient(135deg, #003580 0%, #001f4d 100%)" }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Gallery</span>
          </div>
          <h1 className="text-white" style={{ fontSize: "2.5rem", fontWeight: 700 }}>Photo Gallery</h1>
          <p className="mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>A visual glimpse into life at Preah Ang Duong High School.</p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  backgroundColor: activeCategory === cat ? "#003580" : "white",
                  color: activeCategory === cat ? "white" : "#374151",
                  border: activeCategory === cat ? "2px solid #003580" : "2px solid #e5e7eb",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
            {filtered.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`relative group overflow-hidden rounded-2xl cursor-pointer ${photo.span || ""}`}
                onClick={() => setSelectedPhoto(photo)}
              >
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{photo.alt}</p>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: "#C8A951", color: "white" }}
                  >
                    {photo.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <ImageWithFallback
                src={selectedPhoto.src.replace("w=600", "w=1200").replace("w=800", "w=1200")}
                alt={selectedPhoto.alt}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <div className="mt-3 text-center">
                <p className="text-white font-semibold">{selectedPhoto.alt}</p>
                <span
                  className="text-xs px-3 py-1 rounded-full font-semibold"
                  style={{ backgroundColor: "#C8A951", color: "white" }}
                >
                  {selectedPhoto.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

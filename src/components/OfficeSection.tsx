import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Car } from "lucide-react";
import office1 from "@/assets/office-1.jpg";
import office2 from "@/assets/office-2.jpg";
import office3 from "@/assets/office-3.jpg";

const spaces = [
  {
    src: office1,
    alt: "Therapy room with soft light and comfortable seating",
  },
  {
    src: office2,
    alt: "Quiet waiting area with plants and natural textures",
  },
  {
    src: office3,
    alt: "Calm corner of the office designed for privacy",
  },
];

export const OfficeSection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="office" className="section-padding bg-sage-light/50">
      <div className="container-wide">
        <motion.div
          ref={sectionRef}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary text-sm tracking-wider uppercase block mb-4">
            The Therapy Space
          </span>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
            A Quiet Place to Feel at Ease
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            The environment you walk into matters. This Austin office was
            designed to feel calm, private, and grounding—a place where you can
            slow down and focus on what’s important.
          </p>
        </motion.div>

        <motion.div
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {spaces.map((image, index) => (
            <motion.div
              key={image.alt}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.45,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="aspect-[4/3] rounded-2xl overflow-hidden shadow-medium"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="bg-card rounded-xl p-6 shadow-soft border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">
              Location
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Centrally located in Austin with easy access from downtown and
              nearby neighborhoods.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 shadow-soft border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">
              Scheduling
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Appointments are available during the day and early evening, with
              options for both in-person and secure online sessions.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 shadow-soft border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Car className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">
              Accessibility
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              On-site parking is available, and the office is fully accessible
              with a private ground-floor entrance.
            </p>
          </div>
        </motion.div>

        <motion.div
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center text-muted-foreground"
        >
          <p className="italic">
            Care has been taken to create a quiet, sound-buffered environment
            where your comfort and privacy come first.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

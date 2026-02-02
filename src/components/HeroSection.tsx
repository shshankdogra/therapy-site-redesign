import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-therapy.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Calm therapy space in Austin, Texas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/30" />
      </div>

      <div className="container-wide relative z-10 pt-24">
        <div className="max-w-2xl">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-block text-primary text-sm tracking-wider uppercase mb-6"
          >
            Licensed Professional Counselor · Austin, Texas
          </motion.span>

          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6"
          >
            A Steady Space to Work Through Anxiety, Trauma, and Change
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
          >
            Life doesn’t slow down when things feel heavy. Therapy offers a
            place to pause, reflect, and build tools that support you through
            uncertainty—with care, clarity, and respect for your pace.
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="hero" size="xl">
              Book a Free Consultation
            </Button>
            <Button variant="outline" size="xl">
              Learn About My Approach
            </Button>
          </motion.div>

          <motion.div
            animate={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="mt-12 flex flex-wrap gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>In-person and online sessions available</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>Currently accepting new clients</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

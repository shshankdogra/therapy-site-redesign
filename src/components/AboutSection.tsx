import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import therapistPortrait from "@/assets/therapist-portrait.jpg";

export const AboutSection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-wide">
        <div
          ref={sectionRef}
          className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          <motion.div
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={therapistPortrait}
                alt="Portrait of Dr. Maya Reynolds"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-primary/10 rounded-xl -z-10" />
            <div className="absolute -top-5 -left-5 w-20 h-20 bg-accent/10 rounded-full -z-10" />
          </motion.div>

          <motion.div
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <span className="text-primary text-sm tracking-wider uppercase block mb-4">
              About the Therapist
            </span>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Hi, I’m Dr. Maya Reynolds
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I’ve spent over a decade working with adults who feel stuck,
                overwhelmed, or disconnected from themselves and others. My goal
                is to help you make sense of what you’re feeling without
                pressure or judgment.
              </p>

              <p>
                I draw from evidence-based methods like EMDR, CBT, and
                mindfulness, but I don’t believe in a one-size-fits-all
                approach. Every session is shaped around what feels most helpful
                for you.
              </p>

              <p>
                Therapy with me is collaborative and grounded. We move at your
                pace, focusing on practical tools while also creating space for
                deeper emotional work when you’re ready.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "EMDR Certified",
                "Licensed Professional Counselor",
                "Trauma-Informed Care",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-sage-light text-sage-dark rounded-full text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>

            <Button variant="hero" size="lg" className="mt-8">
              Learn More About My Work
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

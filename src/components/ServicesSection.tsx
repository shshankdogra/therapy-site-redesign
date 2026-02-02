import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const offerings = [
  {
    icon: Brain,
    title: "Anxiety and Stress Support",
    description:
      "If anxiety feels like it’s constantly in the background, therapy can help you slow things down. We’ll explore what’s driving your stress and build practical ways to manage worry, overwhelm, and racing thoughts using evidence-based tools.",
    tags: ["Anxiety", "Panic", "Work Stress"],
  },
  {
    icon: Heart,
    title: "Trauma and PTSD Care",
    description:
      "Past experiences can linger in ways that affect daily life. Using trauma-informed approaches such as EMDR, we’ll work at a pace that feels safe, helping reduce emotional intensity and restore a sense of steadiness.",
    tags: ["EMDR", "Trauma Recovery", "PTSD"],
  },
  {
    icon: Users,
    title: "Relationship-Focused Therapy",
    description:
      "Relationships can bring both connection and pain. Therapy offers space to understand patterns, improve communication, and rebuild trust—whether you’re working through challenges with a partner or reflecting on relationships individually.",
    tags: ["Communication", "Attachment", "Trust"],
  },
];

export const ServicesSection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-wide">
        <motion.div
          ref={sectionRef}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary text-sm tracking-wider uppercase block mb-4">
            Areas of Focus
          </span>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
            Therapy Support Tailored to You
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Everyone’s experience is different. These services are designed to
            meet you where you are, with care that’s thoughtful, flexible, and
            grounded in proven approaches.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {offerings.map((item, index) => (
            <motion.div
              key={item.title}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="bg-card rounded-2xl p-8 shadow-soft border border-border/50"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="font-heading text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Unsure where to start? A short consultation can help clarify what
            support might be most helpful.
          </p>
          <Button variant="hero" size="lg">
            Schedule a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

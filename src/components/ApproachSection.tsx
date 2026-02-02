import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const therapyMethods = [
  {
    title: "EMDR Therapy",
    description:
      "EMDR supports the brain’s natural ability to process painful memories, helping reduce their emotional intensity in a steady, supported way.",
  },
  {
    title: "Cognitive Behavioral Therapy (CBT)",
    description:
      "CBT focuses on recognizing unhelpful thought patterns and gently reshaping them to support emotional balance and clearer decision-making.",
  },
  {
    title: "Mindfulness-Based Therapy",
    description:
      "Mindfulness practices help you slow down, reconnect with the present moment, and build resilience during periods of stress or overwhelm.",
  },
  {
    title: "Attachment-Focused Work",
    description:
      "This approach looks at how early relationships influence current emotions and behaviors, creating space for healthier connections.",
  },
];

const carePrinciples = [
  "A safe, respectful, non-judgmental space",
  "Therapy grounded in research and experience",
  "Shared decision-making throughout the process",
  "Sessions that move at a pace comfortable for you",
  "Flexible options for in-person or online care",
  "Awareness of cultural and personal context",
];

export const ApproachSection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="approach"
      className="section-padding bg-primary text-primary-foreground"
    >
      <div className="container-wide">
        <div
          ref={sectionRef}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          <motion.div
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-primary-foreground/70 text-sm tracking-wider uppercase block mb-4">
              How I Work
            </span>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold mb-8">
              A Thoughtful, Flexible Approach to Healing
            </h2>

            <p className="text-primary-foreground/80 text-lg mb-10 leading-relaxed">
              No two people experience life in the same way. My work blends
              several therapeutic methods, allowing us to choose what feels most
              supportive and effective for your situation.
            </p>

            <div className="space-y-6">
              {therapyMethods.map((method, index) => (
                <motion.div
                  key={method.title}
                  animate={
                    visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="bg-sage-dark/30 rounded-xl p-6"
                >
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    {method.title}
                  </h3>
                  <p className="text-primary-foreground/70 leading-relaxed">
                    {method.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:sticky lg:top-32"
          >
            <div className="bg-sage-dark/20 rounded-2xl p-8 lg:p-10">
              <h3 className="font-heading text-2xl font-semibold mb-8">
                What Working Together Feels Like
              </h3>

              <div className="space-y-5">
                {carePrinciples.map((item, index) => (
                  <motion.div
                    key={item}
                    animate={
                      visible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }
                    }
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + index * 0.08,
                      ease: "easeOut",
                    }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <span className="text-lg text-primary-foreground/90">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-primary-foreground/20">
                <p className="text-primary-foreground/70 italic leading-relaxed">
                  “Therapy isn’t about fixing something that’s broken. It’s
                  about understanding yourself more deeply and learning how to
                  care for what you find.”
                </p>
                <p className="mt-4 font-semibold">— Dr. Maya Reynolds</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What happens in the first therapy session?",
    answer:
      "The first session is a chance for us to connect and understand what brought you here. We’ll talk about your concerns, what you’re hoping for, and any relevant background you’d like to share. I’ll also explain how therapy works with me. There’s no pressure to open up all at once—we go at a pace that feels comfortable for you.",
  },
  {
    question: "How long do people usually stay in therapy?",
    answer:
      "There’s no fixed timeline. Some people feel supported after a few months, while others prefer longer-term work. We’ll regularly check in about how things are going and adjust as needed. The focus is on helping you build skills and insight that support you beyond therapy.",
  },
  {
    question: "Do you work with insurance?",
    answer:
      "I work as an out-of-network provider. I can provide detailed receipts that you may submit to your insurance company for reimbursement. Coverage varies by plan, so it’s a good idea to check your out-of-network mental health benefits ahead of time.",
  },
  {
    question: "Is there a difference between in-person and online sessions?",
    answer:
      "Both options can be very effective. In-person sessions offer a dedicated space away from daily life, while telehealth provides flexibility and convenience. Some people prefer one format, others choose a mix. We’ll decide together what feels right for you.",
  },
  {
    question: "How does EMDR help with trauma?",
    answer:
      "EMDR helps the brain process distressing memories in a more adaptive way. By pairing focused recall with guided eye movements, the emotional charge of painful experiences often decreases. Many people find they can think about past events without feeling as overwhelmed.",
  },
  {
    question: "How will I know if therapy is helping?",
    answer:
      "Progress can look different for everyone. You might notice changes in how you respond to stress, shifts in thinking patterns, improved relationships, or a greater sense of clarity. We’ll set goals early on and revisit them regularly, adjusting our work if something isn’t helping.",
  },
];

export const FAQSection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            ref={sectionRef}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:sticky lg:top-32"
          >
            <span className="text-primary text-sm tracking-wider uppercase block mb-4">
              Questions & Answers
            </span>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Things You Might Be Wondering
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              It’s normal to have questions when considering therapy. These are
              some of the ones I hear most often. If something isn’t covered
              here, we can always talk it through.
            </p>

            <div className="p-6 bg-sage-light rounded-xl">
              <p className="text-foreground font-medium mb-2">
                Want to talk it through?
              </p>
              <p className="text-muted-foreground">
                A free 15-minute consultation can help you decide whether this
                feels like the right next step.
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index}`}
                  className="bg-card rounded-xl px-6 border border-border/50 shadow-soft"
                >
                  <AccordionTrigger className="text-left font-heading text-lg font-medium py-5 hover:text-primary transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Calendar } from "lucide-react";

export const CTASection = () => {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-secondary">
      <div className="container-wide">
        <motion.div
          ref={sectionRef}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-primary text-sm tracking-wider uppercase block mb-4">
            Get Started
          </span>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Taking the First Step Can Feel Big
          </h2>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Reaching out doesn’t mean you have everything figured out. A free
            15-minute consultation gives us space to talk through what you’re
            looking for and whether working together feels right—no pressure,
            just a genuine conversation.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Button
              variant="hero"
              size="xl"
              className="flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book a Free Consultation
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
            <a
              href="tel:+15125551234"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>(512) 555-1234</span>
            </a>

            <a
              href="mailto:maya@drreynoldstherapy.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>maya@drreynoldstherapy.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

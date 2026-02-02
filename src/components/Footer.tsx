import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-wide py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              Dr. Maya Reynolds, LPC
            </h3>
            <p className="text-background/70 leading-relaxed mb-6 max-w-md">
              Thoughtful, evidence-based therapy for adults navigating anxiety,
              trauma, and relationship challenges in Austin. Support that meets
              you where you are.
            </p>
            <div className="flex gap-5">
              {["Psychology Today", "LinkedIn"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-background/60 hover:text-accent transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Therapeutic Approach", href: "#approach" },
                { label: "Office Location", href: "#office" },
                { label: "Questions", href: "#faq" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-background/70">
                  123 Healing Way, Suite 200
                  <br />
                  Austin, TX 78701
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+15125551234"
                  className="text-background/70 hover:text-accent transition-colors"
                >
                  (512) 555-1234
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:maya@drreynoldstherapy.com"
                  className="text-background/70 hover:text-accent transition-colors"
                >
                  maya@drreynoldstherapy.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-background/70">
                  Monday–Thursday: 9am–7pm
                  <br />
                  Friday: 9am–3pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © {year} Dr. Maya Reynolds Therapy
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <a href="#" className="hover:text-background/70 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-background/70 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#office", label: "Office" },
  { href: "#faq", label: "FAQ" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide">
        <nav className="flex h-20 items-center justify-between">
          <a
            href="#"
            className="font-heading text-2xl font-semibold text-foreground"
          >
            Dr. Maya Reynolds
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Button variant="hero">Schedule a Call</Button>
          </div>

          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-foreground"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {menuOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="flex flex-col gap-4 py-6">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-foreground/80 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <Button
                variant="hero"
                size="lg"
                className="mt-4 self-start"
                onClick={() => setMenuOpen(false)}
              >
                Schedule a Call
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

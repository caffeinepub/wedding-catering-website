import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Award,
  Cake,
  ChefHat,
  ClipboardList,
  Clock,
  Flower2,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Star,
  Users,
  UtensilsCrossed,
  Wine,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { SubmissionInput } from "./backend";

// ─── Navbar ─────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/96 backdrop-blur-md shadow-gold" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <a
          href="#home"
          data-ocid="nav.link"
          className="flex items-center gap-3"
        >
          <img
            src="/assets/generated/logo-gcc-transparent.dim_400x400.png"
            alt="Global Connect Caterers logo"
            className="flex-shrink-0"
            style={{
              height: "48px",
              width: "48px",
              objectFit: "contain",
              filter: scrolled ? "none" : "brightness(1.1)",
            }}
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span
              className="font-display font-semibold text-xl md:text-2xl"
              style={{ color: scrolled ? "oklch(35% 0.09 15)" : "#fff" }}
            >
              Global Connect
            </span>
            <span
              className="font-body text-xs tracking-[0.25em] uppercase"
              style={{
                color: scrolled
                  ? "oklch(73.2% 0.12 85)"
                  : "rgba(255,235,180,0.9)",
              }}
            >
              Caterers
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                data-ocid="nav.link"
                className="font-body text-sm tracking-wide transition-colors"
                style={{
                  color: scrolled
                    ? "oklch(22% 0.04 45)"
                    : "rgba(255,255,255,0.9)",
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="tel:9832468096"
          data-ocid="nav.link"
          className="hidden lg:flex items-center gap-2 font-body text-sm font-semibold"
          style={{ color: scrolled ? "oklch(35% 0.09 15)" : "#fff" }}
        >
          <Phone size={14} style={{ color: "oklch(73.2% 0.12 85)" }} />
          9832468096
        </a>

        <button
          type="button"
          data-ocid="nav.toggle"
          className="md:hidden p-2"
          style={{ color: scrolled ? "oklch(22% 0.04 45)" : "#fff" }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-border shadow-lg"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    data-ocid="nav.link"
                    className="font-body text-foreground text-base"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="tel:9832468096"
                  data-ocid="nav.link"
                  className="flex items-center gap-2 font-body text-base font-semibold"
                  style={{ color: "oklch(73.2% 0.12 85)" }}
                >
                  <Phone size={14} /> 9832468096
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src="/assets/generated/hero-wedding.dim_1600x900.jpg"
        alt="Elegant wedding banquet"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-body text-xs md:text-sm tracking-[0.35em] uppercase mb-5"
          style={{ color: "oklch(83% 0.10 85)" }}
        >
          Wedding Catering Specialists &middot; Kolkata
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display font-light text-white leading-tight mb-6"
          style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}
        >
          Creating{" "}
          <span style={{ color: "oklch(85% 0.11 85)", fontStyle: "italic" }}>
            Unforgettable
          </span>
          <br />
          Wedding Feasts
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          From grand buffets to intimate live counters — we craft culinary
          experiences that celebrate your love story.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            asChild
            size="lg"
            data-ocid="hero.primary_button"
            className="font-body text-sm tracking-widest uppercase px-8 py-4 h-auto hover:opacity-90"
            style={{
              background: "oklch(73.2% 0.12 85)",
              color: "oklch(20% 0.03 25)",
            }}
          >
            <a href="#services">Explore Our Services</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            data-ocid="hero.secondary_button"
            className="font-body text-sm tracking-widest uppercase px-8 py-4 h-auto border-white/70 text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#contact">Get a Quote</a>
          </Button>
        </motion.div>

        {/* Pricing badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <span
            className="inline-flex items-center gap-2 font-body text-sm px-5 py-2 rounded-full"
            style={{
              background: "oklch(73.2% 0.12 85 / 0.15)",
              border: "1px solid oklch(73.2% 0.12 85 / 0.5)",
              color: "oklch(92% 0.09 85)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span style={{ color: "oklch(83% 0.12 85)" }}>✦</span>
            Menu starting from ₹499/- per plate
            <span style={{ color: "oklch(83% 0.12 85)" }}>✦</span>
          </span>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div
          className="w-px h-12 mx-auto"
          style={{
            background:
              "linear-gradient(to bottom, rgba(201,168,76,0.8), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

// ─── About ──────────────────────────────────────────────────────────────────────
function About() {
  const badges = [
    { icon: Award, label: "10+ Years Experience" },
    { icon: Users, label: "500+ Weddings Catered" },
    { icon: Leaf, label: "100% Fresh Ingredients" },
  ];
  return (
    <section id="about" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="/assets/generated/gallery-decor.dim_800x600.jpg"
              alt="Wedding venue decoration"
              className="w-full rounded-sm object-cover"
              style={{ height: "480px" }}
            />
            <div
              className="absolute -bottom-4 -right-4 w-full h-full rounded-sm -z-10"
              style={{ border: "2px solid oklch(73.2% 0.12 85)" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p
              className="font-body text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: "oklch(73.2% 0.12 85)" }}
            >
              Our Story
            </p>
            <h2
              className="font-display font-light text-4xl md:text-5xl mb-2"
              style={{ color: "oklch(35% 0.09 15)" }}
            >
              About Global Connect
            </h2>
            <div className="section-divider-left" />
            <p className="font-body text-foreground/80 text-base leading-relaxed mb-5 mt-4">
              With over a decade of culinary expertise, Global Connect Caterers
              has been the trusted choice for weddings across Kolkata. We blend
              traditional Bengali flavors with contemporary presentation,
              creating meals your guests will remember for years.
            </p>
            <p className="font-body text-foreground/70 text-base leading-relaxed mb-10">
              From intimate gatherings to grand celebrations, our passionate
              team of chefs and event specialists ensures every detail is
              perfect — from the first morsel to the final dessert.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center p-4 rounded-sm"
                  style={{
                    background: "oklch(97% 0.01 88)",
                    border: "1px solid oklch(88% 0.025 82)",
                  }}
                >
                  <Icon
                    size={22}
                    className="mb-2"
                    style={{ color: "oklch(73.2% 0.12 85)" }}
                  />
                  <span className="font-body text-xs font-semibold tracking-wide text-foreground/80">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ───────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: UtensilsCrossed,
    title: "Wedding Buffet",
    description:
      "A magnificent multi-course spread featuring authentic Bengali delicacies and pan-Indian favourites, elegantly presented for your guests.",
  },
  {
    icon: ChefHat,
    title: "Live Counters",
    description:
      "Interactive live cooking stations where our chefs prepare fresh chaats, rolls, grills, and more right before your guests' eyes.",
  },
  {
    icon: Cake,
    title: "Dessert Tables",
    description:
      "Curated sweet stations adorned with mithai, pastries, ice cream, and artisanal desserts that delight every palate.",
  },
  {
    icon: Flower2,
    title: "Event Decoration",
    description:
      "Breathtaking floral arrangements, mandap styling, table centrepieces, and complete venue decoration to set the perfect mood.",
  },
  {
    icon: ClipboardList,
    title: "Custom Menus",
    description:
      "Personalised menu planning sessions with our head chef to craft a bespoke culinary experience tailored to your tastes and budget.",
  },
  {
    icon: Wine,
    title: "Bar & Beverages",
    description:
      "Elegant mocktail bars, fresh juice stations, lassi counters, and warm beverages — a refreshing complement to every celebration.",
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="font-body text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(73.2% 0.12 85)" }}
          >
            What We Offer
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl mb-2"
            style={{ color: "oklch(35% 0.09 15)" }}
          >
            Our Catering Services
          </h2>
          <div className="section-divider" />
          <p className="font-body text-foreground/70 max-w-xl mx-auto mt-4 text-base">
            Every package is thoughtfully curated to make your wedding day
            absolutely spectacular.
          </p>
          {/* Pricing callout */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 flex justify-center"
          >
            <span
              className="inline-flex items-center gap-2 font-body text-sm font-medium px-6 py-2.5 rounded-sm"
              style={{
                background: "oklch(97% 0.04 85)",
                border: "1px solid oklch(73.2% 0.12 85 / 0.4)",
                color: "oklch(42% 0.09 40)",
              }}
            >
              <span
                className="text-base"
                style={{ color: "oklch(63% 0.12 75)" }}
              >
                ✦
              </span>
              Packages starting from{" "}
              <strong style={{ color: "oklch(35% 0.09 15)" }}>
                ₹499 per plate
              </strong>
              <span
                className="text-base"
                style={{ color: "oklch(63% 0.12 75)" }}
              >
                ✦
              </span>
            </span>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              data-ocid={`services.item.${i + 1}`}
              className="group p-8 bg-warm-white rounded-sm transition-shadow duration-300 hover:shadow-gold"
              style={{ border: "1px solid oklch(88% 0.025 82)" }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center rounded-full mb-5"
                style={{ background: "oklch(90% 0.06 85)" }}
              >
                <Icon size={22} style={{ color: "oklch(35% 0.09 15)" }} />
              </div>
              <h3
                className="font-display text-2xl font-medium mb-3"
                style={{ color: "oklch(35% 0.09 15)" }}
              >
                {title}
              </h3>
              <p className="font-body text-sm text-foreground/70 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ────────────────────────────────────────────────────────────────────
const GALLERY = [
  {
    src: "/assets/generated/gallery-buffet.dim_800x600.jpg",
    caption: "Grand Buffet",
  },
  {
    src: "/assets/generated/gallery-desserts.dim_800x600.jpg",
    caption: "Dessert Table",
  },
  {
    src: "/assets/generated/gallery-live-counter.dim_800x600.jpg",
    caption: "Live Counter",
  },
  {
    src: "/assets/generated/gallery-starters.dim_800x600.jpg",
    caption: "Starters",
  },
  {
    src: "/assets/generated/gallery-decor.dim_800x600.jpg",
    caption: "Venue Decoration",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="font-body text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(73.2% 0.12 85)" }}
          >
            Our Work
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl mb-2"
            style={{ color: "oklch(35% 0.09 15)" }}
          >
            A Taste of Elegance
          </h2>
          <div className="section-divider" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {GALLERY.map(({ src, caption }, i) => (
            <motion.div
              key={caption}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`gallery.item.${i + 1}`}
              className={`relative group overflow-hidden rounded-sm ${
                i === 0 ? "md:col-span-2" : ""
              }`}
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={src}
                alt={caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-all duration-300 flex items-end">
                <p className="font-display text-white text-lg italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5">
                  {caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ───────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Priya & Rahul Chatterjee",
    event: "Grand Bengali Wedding, December 2023",
    text: "Global Connect Caterers turned our wedding into a true celebration. The food was extraordinary — every dish was bursting with authentic flavour. Our 400 guests couldn't stop talking about the biryani and the live counters!",
    stars: 5,
  },
  {
    name: "Sneha & Arjun Bose",
    event: "Intimate Wedding Reception, March 2024",
    text: "From the first tasting to the final bite, their service was impeccable. The dessert table was a masterpiece. We trusted them completely and they delivered beyond our dreams. Highly recommend!",
    stars: 5,
  },
  {
    name: "Ankita & Sourav Ghosh",
    event: "Grand Ballroom Wedding, January 2024",
    text: "The team at Global Connect is professional, creative, and deeply caring. The decoration complemented the food beautifully. Every detail was perfect — we are so grateful for making our big day unforgettable.",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="font-body text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(73.2% 0.12 85)" }}
          >
            Happy Couples
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl mb-2"
            style={{ color: "oklch(35% 0.09 15)" }}
          >
            What Our Clients Say
          </h2>
          <div className="section-divider" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map(({ name, event, text, stars }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="p-8 bg-warm-white rounded-sm"
              style={{ border: "1px solid oklch(88% 0.025 82)" }}
            >
              <Quote
                size={32}
                className="mb-4 opacity-30"
                style={{ color: "oklch(73.2% 0.12 85)" }}
              />
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].slice(0, stars).map((n) => (
                  <Star
                    key={n}
                    size={14}
                    fill="oklch(73.2% 0.12 85)"
                    style={{ color: "oklch(73.2% 0.12 85)" }}
                  />
                ))}
              </div>
              <p className="font-body text-sm text-foreground/75 leading-relaxed mb-6 italic">
                "{text}"
              </p>
              <div>
                <p
                  className="font-display text-lg font-medium"
                  style={{ color: "oklch(35% 0.09 15)" }}
                >
                  {name}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ────────────────────────────────────────────────────────────────────
function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState<SubmissionInput>({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guests: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Unable to connect. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submitContactForm(form);
      setSubmitted(true);
      toast.success("Enquiry sent! We'll get back to you within 24 hours.");
      setForm({
        name: "",
        email: "",
        phone: "",
        eventDate: "",
        guests: "",
        message: "",
      });
    } catch {
      toast.error("Failed to send. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Phone,
      label: "Phone",
      value: "9832468096",
      href: "tel:9832468096",
    },
    {
      icon: Mail,
      label: "Email",
      value: "gloobalconnectt@gmail.com",
      href: "mailto:gloobalconnectt@gmail.com",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "Ma Apartment, Dakhinayan, Sodepur, Kolkata 700110",
      href: null,
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Monday – Sunday: 9 AM – 9 PM",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="font-body text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(73.2% 0.12 85)" }}
          >
            Get In Touch
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl mb-2"
            style={{ color: "oklch(35% 0.09 15)" }}
          >
            Plan Your Dream Wedding
          </h2>
          <div className="section-divider" />
          <p className="font-body text-foreground/70 max-w-xl mx-auto mt-4 text-base">
            Reach out today for a complimentary consultation and personalised
            quote.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="font-display text-2xl font-medium mb-8"
              style={{ color: "oklch(35% 0.09 15)" }}
            >
              Contact Information
            </h3>
            <div className="flex flex-col gap-6">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full"
                    style={{ background: "oklch(90% 0.06 85)" }}
                  >
                    <Icon size={18} style={{ color: "oklch(35% 0.09 15)" }} />
                  </div>
                  <div>
                    <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        data-ocid="contact.link"
                        className="font-body text-base font-medium hover:underline"
                        style={{ color: "oklch(35% 0.09 15)" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p
                        className="font-body text-base font-medium"
                        style={{ color: "oklch(35% 0.09 15)" }}
                      >
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div
              className="mt-10 p-6 rounded-sm"
              style={{
                background: "oklch(97% 0.01 88)",
                border: "1px solid oklch(73.2% 0.12 85 / 0.3)",
              }}
            >
              <p
                className="font-display text-xl italic mb-2"
                style={{ color: "oklch(35% 0.09 15)" }}
              >
                &ldquo;Every celebration deserves perfection.&rdquo;
              </p>
              <p className="font-body text-sm text-muted-foreground">
                — Global Connect Caterers
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              data-ocid="contact.panel"
              className="p-8 rounded-sm space-y-5"
              style={{
                border: "1px solid oklch(88% 0.025 82)",
                background: "oklch(97% 0.01 88)",
              }}
            >
              <h3
                className="font-display text-2xl font-medium mb-6"
                style={{ color: "oklch(35% 0.09 15)" }}
              >
                Send an Enquiry
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Priya Sharma"
                    data-ocid="contact.input"
                    className="font-body"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                    data-ocid="contact.input"
                    className="font-body"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  data-ocid="contact.input"
                  className="font-body"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="eventDate"
                    className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    Event Date
                  </Label>
                  <Input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={handleChange}
                    data-ocid="contact.input"
                    className="font-body"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="guests"
                    className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    No. of Guests
                  </Label>
                  <Input
                    id="guests"
                    name="guests"
                    type="number"
                    min="1"
                    value={form.guests}
                    onChange={handleChange}
                    placeholder="200"
                    data-ocid="contact.input"
                    className="font-body"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="font-body text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your wedding vision, preferred cuisine, special requirements..."
                  data-ocid="contact.textarea"
                  className="font-body resize-none"
                />
              </div>
              {submitted && (
                <p
                  data-ocid="contact.success_state"
                  className="font-body text-sm text-green-700 bg-green-50 rounded p-3"
                >
                  Your enquiry has been sent! We will contact you within 24
                  hours.
                </p>
              )}
              <Button
                type="submit"
                disabled={submitting}
                data-ocid="contact.submit_button"
                className="w-full font-body text-sm tracking-widest uppercase h-12 hover:opacity-90"
                style={{
                  background: "oklch(73.2% 0.12 85)",
                  color: "oklch(20% 0.03 25)",
                }}
              >
                {submitting ? "Sending..." : "Send Enquiry"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <footer style={{ background: "oklch(22% 0.05 20)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="/assets/generated/logo-gcc-transparent.dim_400x400.png"
              alt="Global Connect Caterers logo"
              className="mb-4"
              style={{
                height: "60px",
                width: "60px",
                objectFit: "contain",
                filter:
                  "brightness(1.1) drop-shadow(0 0 8px rgba(201,168,76,0.3))",
              }}
            />
            <h3
              className="font-display text-3xl font-light mb-2"
              style={{ color: "oklch(83% 0.10 85)" }}
            >
              Global Connect
            </h3>
            <p
              className="font-body text-xs tracking-[0.3em] uppercase mb-4"
              style={{ color: "oklch(70% 0.08 85)" }}
            >
              Caterers
            </p>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: "oklch(75% 0.01 50)" }}
            >
              Creating unforgettable wedding feasts across Kolkata with
              traditional flavors and contemporary elegance.
            </p>
          </div>
          <div>
            <h4
              className="font-body text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: "oklch(73.2% 0.12 85)" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    data-ocid="footer.link"
                    className="font-body text-sm hover:underline"
                    style={{ color: "oklch(70% 0.01 50)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="font-body text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: "oklch(73.2% 0.12 85)" }}
            >
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(73.2% 0.12 85)" }}
                />
                <a
                  href="tel:9832468096"
                  data-ocid="footer.link"
                  className="font-body text-sm hover:underline"
                  style={{ color: "oklch(75% 0.01 50)" }}
                >
                  9832468096
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(73.2% 0.12 85)" }}
                />
                <a
                  href="mailto:gloobalconnectt@gmail.com"
                  data-ocid="footer.link"
                  className="font-body text-sm hover:underline break-all"
                  style={{ color: "oklch(75% 0.01 50)" }}
                >
                  gloobalconnectt@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(73.2% 0.12 85)" }}
                />
                <span
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "oklch(70% 0.01 50)" }}
                >
                  Ma Apartment, Dakhinayan,
                  <br />
                  Sodepur, Kolkata 700110
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(73.2% 0.12 85)" }}
                />
                <span
                  className="font-body text-sm"
                  style={{ color: "oklch(70% 0.01 50)" }}
                >
                  Mon – Sun: 9 AM – 9 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="w-full h-px mb-8"
          style={{
            background:
              "linear-gradient(to right, transparent, oklch(73.2% 0.12 85 / 0.4), transparent)",
          }}
        />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="font-body text-xs"
            style={{ color: "oklch(55% 0.01 50)" }}
          >
            &copy; {year} Global Connect Caterers. All rights reserved.
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "oklch(50% 0.01 50)" }}
          >
            Built with &#10084; using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "oklch(73.2% 0.12 85)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

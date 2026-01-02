import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionHeader, FeatureCard } from "@/components/ui-sections";
import { Bed, UtensilsCrossed, Dumbbell, Sparkles, Clock, Shield } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import roomImage from "@/assets/room-suite.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import gymImage from "@/assets/gym.jpg";

const pillars = [
  {
    icon: <Bed size={28} />,
    title: "Luxury Stay",
    description: "Experience unparalleled comfort in our elegantly appointed rooms and suites, blending Bosnian heritage with modern luxury.",
    link: "/hotel",
    image: roomImage,
  },
  {
    icon: <UtensilsCrossed size={28} />,
    title: "Fine Dining",
    description: "Savor authentic Bosnian cuisine reimagined with contemporary flair, featuring locally-sourced halal ingredients.",
    link: "/restaurant",
    image: restaurantImage,
  },
  {
    icon: <Dumbbell size={28} />,
    title: "Wellness & Fitness",
    description: "Rejuvenate body and soul in our state-of-the-art fitness center and tranquil spa sanctuary.",
    link: "/gym",
    image: gymImage,
  },
];

const features = [
  {
    icon: <Sparkles size={24} />,
    title: "Premium Experience",
    description: "Every detail curated to exceed expectations, from handcrafted amenities to personalized service.",
  },
  {
    icon: <Clock size={24} />,
    title: "24/7 Concierge",
    description: "Our dedicated team is available around the clock to fulfill your every request and desire.",
  },
  {
    icon: <Shield size={24} />,
    title: "Privacy & Security",
    description: "Enjoy complete peace of mind with our discreet service and advanced security measures.",
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Alinar Oasis Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-6"
            >
              Welcome to
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6"
            >
              Alinar Oasis
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="w-24 h-0.5 bg-accent mx-auto mb-6"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body"
            >
              A sophisticated sanctuary in the heart of Sarajevo, where traditional Bosnian elegance meets modern luxury hospitality.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">Book Now</Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/hotel">Explore Rooms</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Three Pillars Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Experience"
            title="Three Pillars of Luxury"
            subtitle="Discover the perfect harmony of accommodation, cuisine, and wellness at Alinar Oasis."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative overflow-hidden rounded-lg shadow-card hover:shadow-luxury transition-all duration-500"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4 text-accent-foreground">
                    {pillar.icon}
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-2">{pillar.title}</h3>
                  <p className="text-primary-foreground/80 text-sm mb-4 line-clamp-2">{pillar.description}</p>
                  <Link
                    to={pillar.link}
                    className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all"
                  >
                    Discover More
                    <span>→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Why Choose Us"
            title="Exceptional Service"
            subtitle="At Alinar Oasis, we believe in creating unforgettable moments through meticulous attention to detail."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={restaurantImage}
            alt="Dining experience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.2em] uppercase mb-4">
              Begin Your Journey
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-primary-foreground mb-6">
              Experience Sarajevo's Finest
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Whether you're seeking a luxurious retreat, an exquisite dining experience, 
              or a wellness escape, Alinar Oasis awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/restaurant">View Menu</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

// @ts-nocheck
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { SectionHeader, FeatureCard } from "@/components/ui-sections";
import { Bed, UtensilsCrossed, Dumbbell, Sparkles, Clock, Shield } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import roomImage from "@/assets/comfortable-apartments.jpg";
import restaurantImage from "@/assets/coffee-shop.jpg";
import gymImage from "@/assets/gym.jpg";

const pillars = [
  {
    icon: <Bed size={28} />,
    title: "Comfortable Apartments",
    description: "Experience unparalleled comfort in our elegantly appointed rooms and suites, blending Bosnian heritage with modern convenience.",
    link: "/hotel",
    image: roomImage,
  },
  {
    icon: <UtensilsCrossed size={28} />,
    title: "Restaurant",
    description: "Savor delicious meals and refreshing drinks in our welcoming restaurant, perfect for any occasion.",
    link: "/restaurant",
    image: restaurantImage,
  },
  {
    icon: <Dumbbell size={28} />,
    title: "Modern Gym",
    description: "Newly opened gym equipped with modern machines, ideal for recreational and professional athletes.",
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

import SEO from "@/components/SEO";

export default function Index() {
  return (
    <Layout>
      <SEO
        title="Alinar Oasis - Luxury Hotel & Restaurant in Sarajevo"
        description="Experience the perfect harmony of accommodation, cuisine, and wellness at Alinar Oasis. Luxury rooms, fine dining, and a modern gym in Sarajevo."
      />
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div
          className="absolute inset-0"

        >
          <img
            src={heroImage}
            alt="Alinar Oasis Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-transparent to-primary/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div

            className="max-w-4xl mx-auto"
          >
            {/* Decorative Element */}
            <div

              className="mb-8"
            >
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-accent/50 flex items-center justify-center backdrop-blur-sm bg-primary/20">
                <span className="font-display text-accent text-3xl font-bold">A</span>
              </div>
            </div>

            <h1

              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-4 drop-shadow-lg"
            >
              Alinar Oasis
            </h1>

            <p
              className="text-accent text-base md:text-xl font-bold tracking-[0.3em] uppercase mb-4 mt-12 drop-shadow-md"
            >
              Budget Hotel & Coffee Shop
            </p>



            <div
              className="flex items-center justify-center gap-4 mb-8"
            >
              <div className="h-px w-16 bg-accent/50" />
              <div className="w-2 h-2 rounded-full bg-accent" />
              <div className="h-px w-16 bg-accent/50" />
            </div>

            <p
              className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-body leading-relaxed"
            >
              Alinar Oasis Budget Hotel & Coffee Shop is a place where comfort, style, and top-tier service create an unforgettable stay. Guests can enjoy a pleasant coffee shop as well as a newly opened gym equipped with modern machines.
            </p>

            <div

              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button variant="hero" size="xl" className="uppercase tracking-widest" asChild>
                <Link to="/contact">Book Your Stay</Link>
              </Button>
              <Button variant="heroOutline" size="xl" className="uppercase tracking-widest" asChild>
                <Link to="/hotel">Explore Rooms</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Chevron Style like Reference */}
        <div

          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div

            className="cursor-pointer"
          >
            <svg
              width="40"
              height="24"
              viewBox="0 0 40 24"
              fill="none"
              className="text-primary-foreground/60 hover:text-accent transition-colors"
            >
              <path
                d="M2 2L20 20L38 2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Experience"
            title="Three Pillars of Hospitality"
            subtitle="Discover the perfect harmony of accommodation, cuisine, and wellness at Alinar Oasis."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <Link
                to={pillar.link}
                key={pillar.title}
                className="group relative block overflow-hidden rounded-lg shadow-card hover:shadow-luxury transition-all duration-500"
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
                  <span
                    className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all"
                  >
                    Discover More
                    <span>→</span>
                  </span>
                </div>
              </Link>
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
          <div

          >
            <span className="inline-block text-accent text-sm tracking-[0.2em] uppercase mb-4">
              Begin Your Journey
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-primary-foreground mb-6">
              Experience Sarajevo's Finest
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Whether you're seeking a comfortable retreat, a relaxing coffee break,
              or a fitness routine, Alinar Oasis awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/restaurant">View Menu</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

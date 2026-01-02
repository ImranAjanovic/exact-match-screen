import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SectionHeader, PriceCard } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Clock, Sparkles, Heart, Award } from "lucide-react";
import gymImage from "@/assets/gym.jpg";

const membershipPlans = [
  {
    title: "Kids",
    price: "40",
    description: "Under 14 years old",
    features: [
      "Access to kids fitness area",
      "Swimming pool access",
      "Group fitness classes",
      "Supervised activities",
    ],
  },
  {
    title: "Students",
    price: "50",
    description: "Valid student ID required",
    features: [
      "Full gym access",
      "Group fitness classes",
      "Locker room access",
      "Flexible hours",
    ],
  },
  {
    title: "Women Only",
    price: "60",
    description: "Special hours available",
    features: [
      "Private workout sessions",
      "Women-only hours",
      "Group fitness classes",
      "Spa discount",
    ],
  },
  {
    title: "Standard",
    price: "70",
    description: "Individual membership",
    features: [
      "Full gym access",
      "All group classes",
      "Locker room access",
      "Fitness assessment",
    ],
  },
  {
    title: "Premium",
    price: "110",
    description: "Gym + Spa access",
    features: [
      "Full gym access",
      "Unlimited spa access",
      "Personal trainer session",
      "Nutrition consultation",
      "Priority booking",
    ],
    highlighted: true,
  },
  {
    title: "Family",
    price: "180",
    description: "Up to 4 family members",
    features: [
      "Full gym access for all",
      "Kids activities included",
      "Group fitness classes",
      "Spa discount",
      "Guest passes",
    ],
  },
];

const facilities = [
  {
    icon: <Dumbbell size={32} />,
    title: "State-of-the-Art Equipment",
    description: "Premium Technogym and Life Fitness equipment for cardio and strength training.",
  },
  {
    icon: <Users size={32} />,
    title: "Group Fitness Classes",
    description: "Yoga, Pilates, HIIT, spinning, and more led by certified instructors.",
  },
  {
    icon: <Sparkles size={32} />,
    title: "Luxury Spa",
    description: "Sauna, steam room, and relaxation area for post-workout recovery.",
  },
  {
    icon: <Heart size={32} />,
    title: "Personal Training",
    description: "One-on-one sessions with expert trainers tailored to your goals.",
  },
  {
    icon: <Clock size={32} />,
    title: "Extended Hours",
    description: "Open 6:00 AM - 10:00 PM daily for your convenience.",
  },
  {
    icon: <Award size={32} />,
    title: "Premium Amenities",
    description: "Complimentary towels, toiletries, and refreshments.",
  },
];

export default function Gym() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={gymImage} alt="Alinar Oasis Fitness Center" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4">
              Wellness Center
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Gym & Fitness
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Elevate your wellness journey in our world-class fitness facility, 
              where luxury meets peak performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Facilities"
            title="Premium Fitness Experience"
            subtitle="Everything you need for a complete wellness transformation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-card rounded-lg shadow-card hover:shadow-luxury transition-all duration-500 border border-border/50 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  {facility.icon}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{facility.title}</h3>
                <p className="text-muted-foreground">{facility.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Memberships"
            title="Choose Your Plan"
            subtitle="Flexible membership options designed to fit your lifestyle and fitness goals."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {membershipPlans.map((plan, index) => (
              <PriceCard
                key={plan.title}
                title={plan.title}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                highlighted={plan.highlighted}
                delay={index * 0.1}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-6">
              All memberships include access to changing rooms, showers, and complimentary water stations.
            </p>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/contact">Start Your Membership</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Schedule Note */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-4">
              Ready to Transform Your Fitness?
            </h3>
            <p className="text-primary-foreground/80 mb-2">
              Open daily from 6:00 AM to 10:00 PM
            </p>
            <p className="text-accent text-xl font-display mb-6">
              +387 33 123 456
            </p>
            <Button variant="hero" asChild>
              <Link to="/contact">Book a Tour</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

// @ts-nocheck
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SectionHeader, PriceCard } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Clock, Sparkles, Heart, Award } from "lucide-react";
import gymImage from "@/assets/gym.jpg";
import { ReactNode } from "react";

interface MembershipPlan {
  title: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const membershipPlans: MembershipPlan[] = [
  {
    title: "Day Pass",
    price: "10",
    description: "Single entry access",
    features: [
      "Full gym access",
      "Locker usage",
      "Shower access",
      "Valid for 24h",
    ],
  },
  {
    title: "Students",
    price: "45",
    description: "Valid student ID required",
    features: [
      "Full gym access",
      "Unlimited visits",
      "Locker room access",
      "Free WiFi",
    ],
  },
  {
    title: "Morning Saver",
    price: "40",
    description: "Entry before 2 PM",
    features: [
      "Access 06:00 - 14:00",
      "Full equipment usage",
      "Locker room access",
      "Perfect for early birds",
    ],
  },
  {
    title: "Standard Monthly",
    price: "60",
    description: "Unlimited access",
    features: [
      "Unlimited 24/7 access",
      "All equipment included",
      "Free parking",
      "Fitness assessment",
    ],
  },
  {
    title: "Premium",
    price: "90",
    description: "Gym + Personal Trainer",
    features: [
      "Everything in Standard",
      "2 PT sessions/month",
      "Nutrition plan",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    title: "3 Months",
    price: "160",
    description: "Quarterly commitment",
    features: [
      "Save on monthly rate",
      "Full gym access",
      "Free parking",
      "Guest pass (1/month)",
    ],
  },
];

interface Facility {
  icon: ReactNode;
  title: string;
  description: string;
}

const facilities: Facility[] = [
  {
    icon: <Dumbbell size={32} />,
    title: "State-of-the-Art Equipment",
    description: "Premium black equipment series for cardio and strength training in a modern neon-lit atmosphere.",
  },
  {
    icon: <Users size={32} />,
    title: "Group Fitness",
    description: "Motivating group sessions including HIIT, spinning, and circuit training.",
  },
  {
    icon: <Sparkles size={32} />,
    title: "Modern Vibes",
    description: "Unique aesthetic with blue and purple LED lighting creating an energetic environment.",
  },
  {
    icon: <Heart size={32} />,
    title: "Cardio Zone",
    description: "Extensive selection of treadmills, ellipticals, and bikes to keep your heart healthy.",
  },
  {
    icon: <Clock size={32} />,
    title: "Extended Hours",
    description: "Open daily for your convenience, fitting your busy schedule.",
  },
  {
    icon: <Award size={32} />,
    title: "Expert Trainers",
    description: "Qualified fitness professionals available to guide your transformation.",
  },
];

import SEO from "@/components/SEO";

export default function Gym() {
  return (
    <Layout>
      <SEO
        title="Fitness Center - Alinar Oasis Gym"
        description="Train in style at Alinar Oasis Gym. State-of-the-art equipment, group fitness classes, and personal training available in Sarajevo."
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={gymImage} alt="Alinar Oasis Fitness Center" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4">
              Fitness Center
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Alinar Oasis Gym
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Train in style at Sarajevo's most modern fitness destination.
              High-tech equipment, neon vibes, and professional support.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Facilities"
            title="Next Level Fitness"
            subtitle="Experience a workout environment designed to inspire and motivate."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={facility.title}
                className="group p-8 bg-card rounded-lg shadow-card hover:shadow-luxury transition-all duration-500 border border-border/50 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  {facility.icon}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{facility.title}</h3>
                <p className="text-muted-foreground">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Memberships"
            title="Join the Club"
            subtitle="Flexible plans for every lifestyle. No hidden fees."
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

          <div
            className="text-center mt-12 animate-fade-in"
          >
            <p className="text-muted-foreground mb-6">
              All memberships include access to changing rooms and showers.
            </p>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/contact">Join Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Schedule Note */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-4">
              Start Your Transformation
            </h3>
            <p className="text-primary-foreground/80 mb-2">
              Želimira Vidovića - Kelija 18A, Sarajevo
            </p>
            <p className="text-accent text-xl font-display mb-6">
              +387 62 912 333
            </p>
            <Button variant="hero" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}

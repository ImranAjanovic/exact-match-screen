// @ts-nocheck
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SectionHeader, PriceCard } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Clock, Sparkles, Heart, Award, Shield } from "lucide-react";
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
    title: "Monthly Membership",
    price: "65",
    description: "Unlimited access",
    features: [
      "Unlimited 24/7 access",
      "All equipment included",
      "Free parking",
      "Fitness assessment",
    ],
    highlighted: true,
  }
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
              Women Only Fitness Center
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Alinar Oasis Gym
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Train in style at Sarajevo's exclusive women-only fitness destination.
              High-tech equipment, neon vibes, and professional support in a private environment.
            </p>
          </div>
        </div>
      </section>

      {/* Women Only Section */}
      <section className="section-padding bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in order-2 lg:order-1">
              <span className="inline-block text-accent text-sm tracking-[0.2em] uppercase mb-4">
                Exclusive Access
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Exclusively for Women
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Alinar Oasis Gym is a sanctuary designed entirely for women.
                We provide a private, comfortable, and supportive environment where you can train with complete confidence.
                The entire facility is dedicated to your fitness journey.
              </p>
              <ul className="space-y-4">
                {[
                  "100% Women-only facility",
                  "Complete privacy and comfort",
                  "Supportive female community",
                  "Relaxed atmosphere"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative order-1 lg:order-2 h-[400px] rounded-lg overflow-hidden shadow-luxury bg-card border border-border/50 group">
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
                <Shield className="w-32 h-32 text-accent/20 group-hover:text-accent/40 transition-colors duration-500" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-background/90 backdrop-blur-sm p-4 rounded-lg border border-accent/20 shadow-sm">
                  <p className="text-accent font-display text-xl text-center">Women Only</p>
                </div>
              </div>
            </div>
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

      {/* Training Options */}
      <section className="section-padding bg-background border-t border-border/50">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Training Options"
            title="Choose Your Path"
            subtitle="Whether you prefer the energy of a group or 1-on-1 guidance, we have the perfect option for you."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
            <div className="bg-card p-8 rounded-lg shadow-card hover:shadow-luxury transition-all duration-300 border border-border/50 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 text-primary">
                <Users size={32} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Group Training</h3>
              <p className="text-muted-foreground">
                Join our high-energy group classes including HIIT, Spinning, and Pilates. Perfect for motivation, community vibes, and pushing your limits together.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-card hover:shadow-luxury transition-all duration-300 border border-border/50 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 text-primary">
                <Award size={32} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Individual Training</h3>
              <p className="text-muted-foreground">
                Get personalized attention with our expert personal trainers. Receive a tailored nutrition and workout plan to reach your specific goals faster.
              </p>
            </div>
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

          <div className="grid grid-cols-1 max-w-md mx-auto">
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
              <br />
              <span className="text-accent font-semibold block mt-2 text-lg mb-4">We also accept Fitpass for daily entry!</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="luxury" size="lg" asChild>
                <Link to="/contact">Join Gym (65 KM)</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://fitpass.ba/" target="_blank" rel="noopener noreferrer">Join with Fitpass</a>
              </Button>
            </div>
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

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({ badge, title, subtitle, centered = true, light = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${centered ? "text-center" : ""}`}
    >
      {badge && (
        <span className={`inline-block text-sm tracking-[0.2em] uppercase mb-4 ${
          light ? "text-accent" : "text-accent"
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 ${
        light ? "text-primary-foreground" : "text-foreground"
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl text-lg ${centered ? "mx-auto" : ""} ${
          light ? "text-primary-foreground/80" : "text-muted-foreground"
        }`}>
          {subtitle}
        </p>
      )}
      <div className={`divider-gold mt-6 ${centered ? "" : "mx-0"}`} />
    </motion.div>
  );
}

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group p-8 bg-card rounded-lg shadow-card hover:shadow-luxury transition-all duration-500 border border-border/50"
    >
      <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
        {icon}
      </div>
      <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

interface PriceCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  delay?: number;
}

export function PriceCard({ title, price, description, features, highlighted = false, delay = 0 }: PriceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative p-8 rounded-lg border transition-all duration-500 ${
        highlighted
          ? "bg-primary text-primary-foreground border-accent shadow-luxury scale-105"
          : "bg-card text-card-foreground border-border hover:shadow-luxury hover:border-accent/50"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full uppercase tracking-wider">
          Most Popular
        </div>
      )}
      <h3 className="font-display text-2xl font-semibold mb-2">{title}</h3>
      <p className={`text-sm mb-4 ${highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        {description}
      </p>
      <div className="mb-6">
        <span className="font-display text-4xl font-bold">{price}</span>
        <span className={`text-sm ${highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}> BAM/month</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-sm">
            <span className={`w-1.5 h-1.5 rounded-full ${highlighted ? "bg-accent" : "bg-accent"}`} />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Wifi, Coffee, Tv, Bath, Mountain, Sparkles, Users, Crown } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomPenthouse from "@/assets/room-penthouse.jpg";

const rooms = [
  {
    name: "Standard Room",
    description: "Elegant comfort meets modern convenience in our thoughtfully designed standard rooms, featuring traditional Bosnian touches.",
    price: "180",
    size: "28 m²",
    guests: "2",
    image: roomStandard,
    amenities: ["King Bed", "City View", "Free WiFi", "Smart TV", "Mini Bar"],
  },
  {
    name: "Deluxe Room",
    description: "Spacious luxury with panoramic views, featuring handcrafted furnishings and a dedicated work area.",
    price: "280",
    size: "42 m²",
    guests: "2",
    image: roomDeluxe,
    amenities: ["King Bed", "Mountain View", "Free WiFi", "Smart TV", "Mini Bar", "Work Desk"],
  },
  {
    name: "Executive Suite",
    description: "Unparalleled elegance with separate living quarters, premium amenities, and stunning mountain vistas.",
    price: "450",
    size: "65 m²",
    guests: "3",
    image: roomSuite,
    amenities: ["King Bed", "Living Room", "Mountain View", "Free WiFi", "Smart TV", "Mini Bar", "Jacuzzi"],
    featured: true,
  },
  {
    name: "Penthouse Suite",
    description: "The pinnacle of luxury. A private sanctuary with panoramic city views, private terrace, and butler service.",
    price: "850",
    size: "120 m²",
    guests: "4",
    image: roomPenthouse,
    amenities: ["Master Bedroom", "Private Terrace", "Living & Dining", "Jacuzzi", "Butler Service", "Kitchen"],
  },
];

const hotelFeatures = [
  { icon: <Wifi size={24} />, title: "High-Speed WiFi", description: "Complimentary throughout the hotel" },
  { icon: <Coffee size={24} />, title: "Room Service", description: "24/7 in-room dining available" },
  { icon: <Bath size={24} />, title: "Luxury Bathrooms", description: "Rain shower & premium toiletries" },
  { icon: <Mountain size={24} />, title: "Scenic Views", description: "City or mountain panoramas" },
  { icon: <Tv size={24} />, title: "Smart Entertainment", description: "55\" Smart TV with streaming" },
  { icon: <Sparkles size={24} />, title: "Daily Housekeeping", description: "Turndown service included" },
];

export default function Hotel() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Alinar Oasis Hotel" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4">
              Accommodation
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Luxury Rooms & Suites
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Experience the perfect harmony of traditional Bosnian elegance and contemporary luxury 
              in our meticulously designed accommodations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Rooms"
            title="Choose Your Sanctuary"
            subtitle="Each room offers a unique blend of comfort and sophistication, designed for the discerning traveler."
          />

          <div className="space-y-16">
            {rooms.map((room, index) => (
              <motion.div
                key={room.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative overflow-hidden rounded-lg shadow-luxury group">
                    {room.featured && (
                      <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-accent text-accent-foreground text-xs font-semibold rounded-full uppercase tracking-wider flex items-center gap-2">
                        <Crown size={14} />
                        Most Popular
                      </div>
                    )}
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="font-display text-3xl font-semibold mb-3 text-foreground">{room.name}</h3>
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users size={16} />
                      Up to {room.guests} guests
                    </span>
                    <span>|</span>
                    <span>{room.size}</span>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{room.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end gap-4 mb-6">
                    <div>
                      <span className="text-muted-foreground text-sm">From</span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-4xl font-bold text-foreground">{room.price}</span>
                        <span className="text-muted-foreground">BAM/night</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="luxury" size="lg" asChild>
                    <Link to="/contact">Check Availability</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Amenities"
            title="Premium Features"
            subtitle="Every room includes our signature amenities designed for your comfort and convenience."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {hotelFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 bg-card rounded-lg border border-border/50 hover:shadow-card transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 text-primary">
                  {feature.icon}
                </div>
                <h4 className="font-display text-sm font-semibold mb-1 text-foreground">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-4">
              Ready to Experience Luxury?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Contact our reservations team to book your perfect stay at Alinar Oasis.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Make a Reservation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

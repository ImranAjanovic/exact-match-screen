import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Wifi, Coffee, Tv, Bath, Mountain, Sparkles, Users, Crown } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import roomDeluxeDouble from "@/assets/room-deluxe-double.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";


// Deluxe Double Images
import dd1 from "@/assets/rooms/deluxe-double/1.jpg";
import dd2 from "@/assets/rooms/deluxe-double/2.jpg";
import dd3 from "@/assets/rooms/deluxe-double/3.jpg";
import dd4 from "@/assets/rooms/deluxe-double/4.jpg";
import dd5 from "@/assets/rooms/deluxe-double/5.jpg";
import dd6 from "@/assets/rooms/deluxe-double/6.jpg";

// Standard Double Images
import sd1 from "@/assets/rooms/standard-double/1.jpg";
import sd2 from "@/assets/rooms/standard-double/2.jpg";
import sd3 from "@/assets/rooms/standard-double/3.jpg";
import sd4 from "@/assets/rooms/standard-double/4.jpg";

// Junior Suite Images
import js1 from "@/assets/rooms/junior-suite/1.jpg";
import js2 from "@/assets/rooms/junior-suite/2.jpg";
import js3 from "@/assets/rooms/junior-suite/3.jpg";
import js4 from "@/assets/rooms/junior-suite/4.jpg";
import js5 from "@/assets/rooms/junior-suite/5.jpg";
import js6 from "@/assets/rooms/junior-suite/6.jpg";
import js7 from "@/assets/rooms/junior-suite/7.jpg";
import js8 from "@/assets/rooms/junior-suite/8.jpg";

// Two-Bedroom Family Apartment Images
import tbf1 from "@/assets/rooms/two-bedroom-family-apartment/1.jpg";
import tbf2 from "@/assets/rooms/two-bedroom-family-apartment/2.jpg";
import tbf3 from "@/assets/rooms/two-bedroom-family-apartment/3.jpg";
import tbf4 from "@/assets/rooms/two-bedroom-family-apartment/4.jpg";
import tbf5 from "@/assets/rooms/two-bedroom-family-apartment/5.jpg";

// One-Bedroom Apartment Images
import oba1 from "@/assets/rooms/one-bedroom-apartment/1.jpg";
import oba2 from "@/assets/rooms/one-bedroom-apartment/2.jpg";
import oba3 from "@/assets/rooms/one-bedroom-apartment/3.jpg";
import oba4 from "@/assets/rooms/one-bedroom-apartment/4.jpg";
import oba5 from "@/assets/rooms/one-bedroom-apartment/5.jpg";

const rooms = [
  {
    name: "Deluxe Double Room",
    description: "This air-conditioned double room features a fully equipped kitchenette, a flat-screen TV with streaming services, a private bathroom, and an outdoor dining area. Perfect for couples seeking comfort and convenience.",
    price: "180",
    size: "15 m²",
    guests: "2",
    image: roomDeluxeDouble,
    images: [dd1, dd2, dd3, dd4, dd5, dd6],
    amenities: ["King Bed", "Kitchenette", "AC", "Free WiFi", "Smart TV", "Balcony"],
  },
  {
    name: "Standard Double Room",
    description: "The kitchenette comes with a refrigerator, kitchenware and a tea and coffee maker. This air-conditioned double room includes a flat-screen TV with streaming services, a private bathroom as well as an outdoor dining area. The unit offers 1 bed.",
    price: "150",
    size: "13 m²",
    guests: "2",
    image: sd1,
    images: [sd1, sd2, sd3, sd4],
    amenities: ["Kitchenette", "AC", "Free WiFi", "Smart TV", "Outdoor Dining", "Ensuite Bathroom"],
  },
  {
    name: "Junior Suite",
    description: "Featuring a private entrance, this air-conditioned suite consists of 1 living room, 1 separate bedroom and 1 bathroom with a walk-in shower and bidet. The suite's kitchenette is available for cooking and storing food. This suite features soundproof walls, a tea and coffee maker, flat-screen TV with streaming services, as well as chocolate for guests.",
    price: "450",
    size: "35 m²",
    guests: "4",
    image: js1,
    images: [js1, js2, js3, js4, js5, js6, js7, js8],
    amenities: ["Bedroom + Living Room", "Kitchenette", "AC", "Soundproof", "Private Entrance", "Streaming TV"],
    featured: true,
  },
  {
    name: "Two-Bedroom Family Apartment",
    description: "A spacious recently renovated apartment featuring two separate bedrooms and a living area. Bedroom 1 contains 1 queen bed, while Bedroom 2 is equipped with 2 bunk beds. The living room includes 1 sofa bed. The unit offers a total of 4 beds and 2 bathrooms, providing ample space for families or groups.",
    price: "220",
    size: "55 m²",
    guests: "5",
    image: tbf1,
    images: [tbf1, tbf2, tbf3, tbf4, tbf5],
    amenities: ["2 Bedrooms", "2 Bathrooms", "Kitchenette", "AC", "Free WiFi", "Private Entrance"],
  },
  {
    name: "One-Bedroom Apartment",
    description: "This apartment features a living room with a sofa bed and a separate bedroom with a queen bed. Guests will find a stovetop, a refrigerator, kitchenware and an oven in the well-fitted kitchen. The air-conditioned apartment provides a flat-screen TV, a tea and coffee maker, a seating area, a dining area as well as city views.",
    price: "200",
    size: "45 m²",
    guests: "3",
    image: oba1,
    images: [oba1, oba2, oba3, oba4, oba5],
    amenities: ["Bedroom + Living Room", "Kitchenette", "AC", "Free WiFi", "City View", "Private Entrance"],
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

import SEO from "@/components/SEO";

export default function Hotel() {
  return (
    <Layout>
      <SEO
        title="Luxury Rooms & Suites - Alinar Oasis Hotel"
        description="Stay in comfort at Alinar Oasis. Our apartments and suites offer modern amenities, kitchenettes, and stunning views of Sarajevo."
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Alinar Oasis Hotel" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div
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
          </div>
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
              <div
                key={room.name}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
              >
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  {room.images ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="relative overflow-hidden rounded-lg shadow-luxury group cursor-pointer">
                          {room.featured && (
                            <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-accent text-accent-foreground text-xs font-semibold rounded-full uppercase tracking-wider flex items-center gap-2">
                              <Crown size={14} />
                              Most Popular
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                            <div className="bg-white/90 text-black px-4 py-2 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                              <span className="text-sm font-medium">View Gallery</span>
                            </div>
                          </div>
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-[90vw] p-0 bg-transparent border-none shadow-none">
                        <Carousel className="w-full">
                          <CarouselContent>
                            {room.images.map((img, i) => (
                              <CarouselItem key={i}>
                                <div className="p-1">
                                  <img
                                    src={img}
                                    alt={`${room.name} view ${i + 1}`}
                                    className="w-full h-[60vh] object-contain rounded-lg"
                                  />
                                </div>
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                          <CarouselPrevious className="left-2" />
                          <CarouselNext className="right-2" />
                        </Carousel>
                      </DialogContent>
                    </Dialog>
                  ) : (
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
                  )}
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
              </div>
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
              <div
                key={feature.title}

                className="text-center p-6 bg-card rounded-lg border border-border/50 hover:shadow-card transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 text-primary">
                  {feature.icon}
                </div>
                <h4 className="font-display text-sm font-semibold mb-1 text-foreground">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div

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
          </div>
        </div>
      </section>
    </Layout>
  );
}

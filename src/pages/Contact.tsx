// @ts-nocheck
import { useState } from "react";

import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/ui-sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-hotel.jpg";

const contactInfo = [
  {
    icon: <MapPin size={24} />,
    title: "Address",
    details: ["Želimira Vidovića - Kelija 18A", "71000 Sarajevo", "Bosnia and Herzegovina"],
  },
  {
    icon: <Phone size={24} />,
    title: "Phone",
    details: ["+387 62 912 333"],
  },
  {
    icon: <Mail size={24} />,
    title: "Email",
    details: ["info@alinaroasis.ba", "reservations@alinaroasis.ba"],
  },
  {
    icon: <Clock size={24} />,
    title: "Hours",
    details: ["Reception: 24/7", "Restaurant: 7:00 - 23:00", "Gym: 6:00 - 22:00"],
  },
];

import SEO from "@/components/SEO";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubjectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, subject: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent!",
      description: "Thank you for contacting Alinar Oasis. We'll respond within 24 hours.",
    });

    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      <SEO
        title="Contact Us - Alinar Oasis"
        description="Get in touch with Alinar Oasis for reservations and inquiries. Located at Želimira Vidovića - Kelija 18A, Sarajevo."
      />
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Contact Alinar Oasis" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div

          >
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4">
              Get in Touch
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              We're here to help make your experience at Alinar Oasis extraordinary. Reach out for reservations or any inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={info.title}

                className="bg-card p-6 rounded-lg shadow-card border border-border/50 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 text-primary-foreground">
                  {info.icon}
                </div>
                <h4 className="font-display text-lg font-semibold mb-2 text-foreground">{info.title}</h4>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-muted-foreground text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div

            >
              <SectionHeader
                badge="Send a Message"
                title="Inquiries & Reservations"
                subtitle="Fill out the form below and our team will respond within 24 hours."
                centered={false}
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="bg-card"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+387 XX XXX XXX"
                      className="bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Select value={formData.subject} onValueChange={handleSubjectChange} required>
                      <SelectTrigger className="bg-card">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="room-reservation">Room Reservation</SelectItem>
                        <SelectItem value="restaurant-booking">Restaurant Booking</SelectItem>
                        <SelectItem value="gym-membership">Gym Membership</SelectItem>
                        <SelectItem value="event-inquiry">Event Inquiry</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can assist you..."
                    rows={5}
                    required
                    className="bg-card resize-none"
                  />
                </div>

                <Button type="submit" variant="luxury" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Map */}
            <div

              className="h-full min-h-[400px]"
            >
              <div className="h-full rounded-lg overflow-hidden shadow-luxury">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2878.275825310619!2d18.34969231550503!3d43.82916677911578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758ca6e23293815%3A0xc312484551104e7b!2s%C5%Ueelimira%20Vidovi%C4%87a%20Kelija%2018a%2C%20Sarajevo%2071000!5e0!3m2!1sen!2sba!4v1672617600000!5m2!1sen!2sba"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Alinar Oasis Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

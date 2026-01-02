import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/ui-sections";
import { Coffee, Leaf, Clock } from "lucide-react";
import restaurantImage from "@/assets/restaurant.jpg";

const menuCategories = [
  {
    name: "Breakfast",
    subtitle: "Served 7:00 - 11:00",
    items: [
      { name: "Traditional Bosnian Breakfast", description: "Kajmak, fresh bread, tomatoes, olives, and Bosnian cheese platter", price: "24" },
      { name: "Eggs Benedict Sarajevo", description: "Poached eggs on toasted somun with suđuk and hollandaise", price: "22" },
      { name: "Fresh Omelette", description: "Three-egg omelette with your choice of vegetables and cheese", price: "18" },
      { name: "Continental Pastries", description: "Selection of fresh croissants, pain au chocolat, and local pastries", price: "16" },
    ],
  },
  {
    name: "Main Courses",
    subtitle: "Signature Dishes",
    items: [
      { name: "Filet Mignon", description: "Premium beef tenderloin with truffle mash and seasonal vegetables", price: "68" },
      { name: "Lamb Shank Sarajevo", description: "Slow-braised lamb with herbs, served with creamy polenta", price: "58" },
      { name: "Pan-Seared Sea Bass", description: "Mediterranean sea bass with lemon butter and grilled asparagus", price: "52" },
      { name: "Chicken Supreme", description: "Free-range chicken breast with wild mushroom sauce", price: "42" },
      { name: "Vegetarian Moussaka", description: "Layered eggplant, zucchini, and tomatoes with béchamel", price: "36" },
    ],
  },
  {
    name: "BBQ Specialties",
    subtitle: "From Our Grill",
    items: [
      { name: "Mixed Grill Platter", description: "Ćevapi, sudžukice, pljeskavica, and grilled vegetables for two", price: "78" },
      { name: "Premium Ćevapi", description: "Hand-rolled beef and lamb ćevapi with onions and kajmak", price: "28" },
      { name: "Sudžukice", description: "Traditional spiced sausages with roasted peppers", price: "26" },
      { name: "Lamb Chops", description: "Herb-crusted lamb chops with mint yogurt", price: "54" },
      { name: "Grilled Ribeye", description: "400g ribeye steak with chimichurri and roasted potatoes", price: "72" },
    ],
  },
  {
    name: "Desserts",
    subtitle: "Sweet Indulgence",
    items: [
      { name: "Baklava Selection", description: "Assorted traditional baklava with pistachio and walnut", price: "16" },
      { name: "Hurmašice", description: "Traditional Bosnian syrup-soaked cookies with walnuts", price: "14" },
      { name: "Chocolate Soufflé", description: "Warm Belgian chocolate soufflé with vanilla ice cream", price: "18" },
      { name: "Tufahija", description: "Poached apple stuffed with walnuts and whipped cream", price: "14" },
    ],
  },
  {
    name: "Beverages",
    subtitle: "Non-Alcoholic Selection",
    items: [
      { name: "Bosnian Coffee", description: "Traditional dzezva-prepared coffee with lokum", price: "8" },
      { name: "Premium Tea Selection", description: "Organic teas from around the world", price: "7" },
      { name: "Fresh Squeezed Juices", description: "Orange, apple, grapefruit, or seasonal blend", price: "10" },
      { name: "Signature Mocktails", description: "Virgin Mojito, Berry Fizz, or Passion Sunrise", price: "14" },
      { name: "Smoothie Bowl", description: "Açaí, mango, or mixed berry with granola topping", price: "16" },
      { name: "Mineral Water", description: "Still or sparkling, 750ml", price: "6" },
    ],
  },
];

const diningFeatures = [
  { icon: <Leaf size={24} />, title: "Locally Sourced", description: "Fresh ingredients from Bosnian farms" },
  { icon: <Coffee size={24} />, title: "Halal Certified", description: "All our meats are 100% halal" },
  { icon: <Clock size={24} />, title: "Open Daily", description: "Breakfast, lunch, and dinner service" },
];

export default function Restaurant() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={restaurantImage} alt="Alinar Oasis Restaurant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4">
              Culinary Excellence
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Alinar Oasis Dining
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Savor authentic Bosnian cuisine reimagined with contemporary elegance. 
              Every dish tells a story of tradition and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dining Features */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {diningFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Menu"
            title="A Culinary Journey"
            subtitle="From traditional Bosnian breakfast to exquisite dinner selections, our menu celebrates local flavors with international finesse."
          />

          <div className="max-w-4xl mx-auto space-y-16">
            {menuCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-center mb-8">
                  <h3 className="font-display text-3xl font-semibold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-accent text-sm tracking-wider uppercase">{category.subtitle}</p>
                  <div className="divider-gold mt-4" />
                </div>

                <div className="space-y-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                      className="group flex justify-between items-start gap-4 pb-4 border-b border-border/50 hover:border-accent/50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-display text-xl font-bold text-accent">{item.price}</span>
                        <span className="text-muted-foreground text-sm ml-1">BAM</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-16 text-center"
          >
            <p className="text-muted-foreground text-sm italic">
              All prices are in BAM (Bosnian Convertible Mark). Service charge not included. 
              Please inform our staff of any dietary requirements or allergies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reservations CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-4">
              Reserve Your Table
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-4">
              For reservations and private dining inquiries, please contact us.
            </p>
            <div className="flex flex-col items-center gap-4">
              <a href="tel:+38733123456" className="text-accent text-2xl font-display font-semibold hover:underline">
                +387 33 123 456
              </a>
              <p className="text-primary-foreground/60 text-sm">
                Open daily: Breakfast 7:00-11:00 | Lunch 12:00-15:00 | Dinner 18:00-23:00
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

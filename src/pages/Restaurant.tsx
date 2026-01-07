// @ts-nocheck
import { Layout } from "@/components/Layout";
import { SectionHeader } from "@/components/ui-sections";
import { Coffee, Leaf, Clock } from "lucide-react";
import restaurantImage from "@/assets/restaurant.jpg";

const foodCategories = [
  {
    name: "Breakfast",
    subtitle: "Start Your Day",
    items: [
      { name: "Omelette", description: "3 Eggs, Bread", price: "6.00" },
      { name: "Omelette with Salami", description: "3 Eggs, Salami, Tomato, Sour Cream, Bread", price: "7.00" },
      { name: "Omelette with Cheese", description: "3 Eggs, Edam Cheese, Tomato, Sour Cream, Bread", price: "7.00" },
      { name: "Eggs with Sausages", description: "3 Eggs, Sausages, Bread", price: "7.00" },
      { name: "Polenta", description: "Cornmeal, Sour Cream or Clotted Cream", price: "6.00" },
      { name: "Fritters", description: "6 Pieces", price: "5.00" },
      { name: "Fritters with Sour Cream", description: "6 Pieces, Sour Cream", price: "7.00" },
    ],
  },
  {
    name: "Soups & Toast",
    subtitle: "Light & Warm",
    items: [
      { name: "Alinar Kljukuša", description: "Flour, Potato, Garlic, Sour Cream, Butter", price: "12.00" },
      { name: "Bey's Soup", description: "Okra, Chicken, Spices", price: "6.00" },
      { name: "Tarhana Soup", description: "Beef, Tarhana, Spices", price: "6.00" },
      { name: "Soup", description: "Chicken, Vegetables, Pasta", price: "6.00" },
      { name: "Toast with Gouda/Edamer", description: "Gouda Cheese, Butter", price: "4.50" },
      { name: "Toast with Turkey", description: "Turkey Salami, Butter", price: "5.00" },
      { name: "Toast with Turkey and Cheese", description: "Turkey Salami, Gouda Cheese, Butter", price: "6.00" },
    ],
  },
  {
    name: "Salads",
    subtitle: "Fresh & Healthy",
    items: [
      { name: "Chicken Salad", description: "Tomato, Cucumber, Fresh Pepper, Marinated Chicken Strips, Dressing", price: "10.00" },
      { name: "Caprese Salad", description: "Lettuce, Tomato, Cucumber, Onion and Feta Cheese", price: "10.00" },
      { name: "Cabbage Salad", description: "", price: "5.00" },
      { name: "Mixed Salad", description: "", price: "6.00" },
      { name: "Coleslaw", description: "", price: "7.00" },
    ],
  },
  {
    name: "Grill Specialties",
    subtitle: "From the Fire",
    items: [
      { name: "Mix Grill for 4", description: "4 Grilled Chicken Fillets, 4 Chicken Skewers, 4 Breaded Chicken Fillets, 8 Ćevapi, 4 Flatbread, French Fries", price: "65.00" },
      { name: "Trout Fish", description: "Fish, mixture of potato salad or french fries", price: "18.00" },
    ],
  },

  {
    name: "Burgers & Main Dishes",
    subtitle: "Hearty Meals",
    items: [
      { name: "Alinar Burger", description: "Beef, Lettuce, Sauce, French Fries, Cheese", price: "8.50" },
      { name: "Cheeseburger", description: "Beef, Lettuce, Sauce, French Fries, Cheese", price: "9.00" },
      { name: "Chickenburger", description: "Chicken, Lettuce, Sauce, French Fries", price: "8.50" },
      { name: "Chicken Nuggets", description: "Breaded Chicken Fillet, French Fries", price: "9.00" },
      { name: "Chicken Wrap", description: "Chicken, Sauce, Lettuce, French Fries, Tortilla", price: "9.00" },
      { name: "Breaded Cheese", description: "Cheese, French Fries", price: "8.00" },
      { name: "Chicken Risotto", description: "Rice, Chicken, Cooking Cream", price: "8.00" },
    ],
  },
];

const drinkCategories = [
  {
    name: "Hot Drinks",
    subtitle: "Coffee & Tea",
    items: [
      { name: "Espresso", description: "", price: "2.50" },
      { name: "Small Macchiato", description: "", price: "3.00" },
      { name: "Large Macchiato", description: "", price: "3.50" },
      { name: "Capuccino", description: "", price: "3.50" },
      { name: "Americano", description: "", price: "4.00" },
      { name: "Latte", description: "", price: "3.50" },
      { name: "Double Espresso", description: "", price: "4.00" },
      { name: "Hot Chocolate", description: "", price: "4.50" },
      { name: "Nescafé", description: "", price: "4.00" },
      { name: "Bosnian Coffee", description: "", price: "3.00" },
      { name: "Tea", description: "", price: "3.50" },
    ],
  },
  {
    name: "Cold Beverages",
    subtitle: "Refreshing Drinks",
    items: [
      { name: "Frappuccino", description: "", price: "4.50" },
      { name: "Frappe Nescafé", description: "", price: "4.00" },
      { name: "Iced Coffee Alfredo", description: "", price: "4.00" },
      { name: "Iced Coffee Vanilla", description: "", price: "3.00" },
      { name: "Cedevita", description: "", price: "3.50" },
      { name: "Natural Iced Tea", description: "", price: "4.00" },
      { name: "Fruit Mohito", description: "", price: "5.00" },
      { name: "Sky Cola / Zero", description: "", price: "3.00" },
      { name: "Cocta", description: "", price: "4.00" },
      { name: "Fructal / Juices", description: "", price: "4.00" },
      { name: "Mineral / Natural Water", description: "", price: "2.50" },
      { name: "Energy Drink", description: "", price: "4.00" },
      { name: "Red Bull", description: "", price: "5.00" },
      { name: "Schweppes", description: "Tonic, Bitter Lemon, Tangerine", price: "4.00" },
    ],
  },
  {
    name: "Fresh Juices",
    subtitle: "Vitamin Boost",
    items: [
      { name: "Lemonade", description: "", price: "4.00" },
      { name: "Fresh Orange Juice", description: "", price: "5.00" },
      { name: "Smoothies", description: "Regular, Protein, or Forest Fruit", price: "6.00" },
      { name: "Fruit Mix + Oats", description: "", price: "6.00" },
    ],
  },
  {
    name: "Sides & Sauces",
    subtitle: "Perfect Additions",
    items: [
      { name: "Clotted Cream (Kajmak)", description: "", price: "2.00" },
      { name: "French Fries – Small", description: "", price: "3.00" },
      { name: "French Fries – Large", description: "", price: "5.00" },
      { name: "Sauces", description: "Alinar, Extra Hot, Danivan, Smash, Tzatziki, Tartar", price: "2.00" },
    ],
  },
  {
    name: "Desserts",
    subtitle: "Sweet Treats",
    items: [
      { name: "Baklava – Piece", description: "Walnuts, Phyllo Pastry, Sugar Syrup", price: "6.00" },
      { name: "Pancakes – Portion", description: "Nutella, Chocolate, and Jam", price: "6.00" },
      { name: "Dessert", description: "", price: "3.00" },
    ],
  },
];

const diningFeatures = [
  { icon: <Leaf size={24} />, title: "Locally Sourced", description: "Fresh ingredients from Bosnian farms" },
  { icon: <Coffee size={24} />, title: "Halal Certified", description: "All our meats are 100% halal" },
  { icon: <Clock size={24} />, title: "Open Daily", description: "Breakfast, lunch, and dinner service" },
  { icon: <Coffee size={24} />, title: "Premium Coffee", description: "Barista-crafted specialty coffee" },
];

import SEO from "@/components/SEO";

function MenuColumn({ categories }: { categories: typeof foodCategories }) {
  return (
    <div className="space-y-16">
      {categories.map((category) => (
        <div key={category.name} className="break-inside-avoid">
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl font-semibold text-foreground mb-2">
              {category.name}
            </h3>
            <p className="text-accent text-sm tracking-wider uppercase">{category.subtitle}</p>
            <div className="divider-gold mt-4" />
          </div>

          <div className="space-y-6">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="group flex justify-between items-start gap-4 pb-4 border-b border-border/50 hover:border-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h4>
                  {item.description && (
                    <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="font-display text-xl font-bold text-accent">{item.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">BAM</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Restaurant() {
  return (
    <Layout>
      <SEO
        title="Fine Dining - Alinar Oasis Restaurant"
        description="Savor authentic Bosnian cuisine and international dishes at Alinar Oasis Restaurant. Open daily for breakfast, lunch, and dinner."
      />
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={restaurantImage} alt="Alinar Oasis Restaurant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="animate-fade-in">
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
          </div>
        </div>
      </section>

      {/* Dining Features */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {diningFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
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

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
            <MenuColumn categories={foodCategories} />
            <MenuColumn categories={drinkCategories} />
          </div>

          {/* Note */}
          <div
            className="max-w-2xl mx-auto mt-16 text-center"
          >
            <p className="text-muted-foreground text-sm italic">
              All prices are in BAM (Bosnian Convertible Mark). Service charge not included.
              Please inform our staff of any dietary requirements or allergies.
            </p>
          </div>
        </div>
      </section>

      {/* Reservations CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div>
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
          </div>
        </div>
      </section>
    </Layout >
  );
}

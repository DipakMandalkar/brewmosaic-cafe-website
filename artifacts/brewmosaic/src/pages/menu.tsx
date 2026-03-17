import { useState } from "react";
import { AnimatedSection, AnimatedStaggerGroup, AnimatedStaggerItem } from "@/components/animated-section";

const menuData = {
  "Hot Coffee": [
    { name: "Espresso", price: "$3.50", desc: "Double shot of our house blend" },
    { name: "Americano", price: "$3.75", desc: "Espresso over hot water" },
    { name: "Macchiato", price: "$4.00", desc: "Espresso marked with a touch of foam" },
    { name: "Cortado", price: "$5.00", desc: "Equal parts espresso and steamed milk" },
    { name: "Cappuccino", price: "$4.75", desc: "Espresso, thick layer of microfoam" },
    { name: "Mosaic Latte", price: "$6.50", desc: "House vanilla bean syrup, espresso, milk" },
  ],
  "Cold Brew": [
    { name: "Classic Cold Brew", price: "$4.75", desc: "Steeped 18 hours" },
    { name: "Cold Brew Reserve", price: "$5.75", desc: "Single origin seasonal beans" },
    { name: "Vanilla Sweet Cream", price: "$6.00", desc: "Cold brew topped with house sweet cream" },
    { name: "Nitro Cold Brew", price: "$6.25", desc: "Infused with nitrogen for a creamy texture" },
  ],
  "Specialty Drinks": [
    { name: "Honey Bee Flat White", price: "$7.00", desc: "Local honey, ristretto, oat milk" },
    { name: "Lavender Oat Latte", price: "$6.75", desc: "House lavender syrup, espresso, oat milk" },
    { name: "Matcha Latte", price: "$6.50", desc: "Ceremonial grade matcha, lightly sweetened" },
    { name: "Chai Spice", price: "$5.50", desc: "Masala chai blend, steamed milk, cinnamon" },
  ],
  "Pastries": [
    { name: "Butter Croissant", price: "$4.00", desc: "Flaky, buttery, baked fresh daily" },
    { name: "Almond Croissant", price: "$4.50", desc: "Filled and topped with almond frangipane" },
    { name: "Blueberry Muffin", price: "$3.75", desc: "Loaded with fresh blueberries and streusel" },
    { name: "Cinnamon Roll", price: "$4.25", desc: "Cream cheese frosting, served warm" },
  ],
  "Desserts": [
    { name: "Chocolate Brownie", price: "$4.50", desc: "Dense, fudgy, dark chocolate" },
    { name: "Cheesecake Slice", price: "$5.75", desc: "Classic NY style with berry compote" },
    { name: "Tiramisu", price: "$6.00", desc: "Espresso soaked ladyfingers, mascarpone" },
  ],
  "Sandwiches": [
    { name: "Avocado Toast", price: "$8.50", desc: "Sourdough, smashed avo, chili flakes, microgreens" },
    { name: "Caprese Panini", price: "$9.00", desc: "Fresh mozzarella, tomato, pesto, balsamic glaze" },
    { name: "Turkey & Brie", price: "$9.75", desc: "Roast turkey, brie, fig jam, arugula on ciabatta" },
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState(Object.keys(menuData)[0]);

  return (
    <div className="pt-24 min-h-screen bg-[#FFF9F2]">
      {/* Page Header */}
      <section className="bg-secondary/40 py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Menu</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Thoughtfully sourced, carefully crafted. We take pride in every cup and crumb we serve.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Menu Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {Object.keys(menuData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === category
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-white text-foreground hover:bg-secondary border border-border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatedStaggerGroup key={activeTab} className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {menuData[activeTab as keyof typeof menuData].map((item, index) => (
            <AnimatedStaggerItem key={index} className="flex flex-col">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-xl font-serif font-bold text-foreground">{item.name}</h3>
                <div className="flex-grow mx-4 border-b-2 border-dotted border-border/60 relative top-[-6px]"></div>
                <span className="text-lg font-medium text-primary">{item.price}</span>
              </div>
              <p className="text-muted-foreground">{item.desc}</p>
            </AnimatedStaggerItem>
          ))}
        </AnimatedStaggerGroup>
        
        {/* Decorative element bottom */}
        <div className="mt-24 flex justify-center opacity-30">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="mark" className="w-12 h-12 grayscale" />
        </div>
      </section>
    </div>
  );
}

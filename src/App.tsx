/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, ShoppingBag } from 'lucide-react';

import shortribs from "./images/shortribs.jpeg";
import chicken from "./images/chicken.jpeg";
import truffle from "./images/truffle.jpeg";
import margherita from "./images/margherita.jpeg";
import molten from "./images/molten.jpeg";
import show from "./images/show.jpeg";
import logo from './images/logo.png';


interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "SHORT RIBS",
    description: "SAUCE, CARMELIZED ONION, SHORT RIBS BEEF, PARMESAN",
    price: "6.200 OMR",
    category: "PIZZA",
    image: shortribs
  },
  {
    id: 2,
    name: "TRUFFLE PIZZA",
    description: "TRUFFLE AND OMANI MUSHROOM, SIGNATURE WHITE SAUCE, MOZZARELLA, PARMESAN, TRUFFLE OIL",
    price: "6.800 OMR",
    category: "PIZZA",
    image: truffle
  },
  {
    id: 3,
    name: "PIZZA AL POLLO",
    description: "SAUCE, CHICKEN, JALAPENO, SPRING ONION, SESAME SEEDS, POTATO, JALAPENO AIOLI",
    price: "6.800 OMR",
    category: "PIZZA",
    image: chicken
  },
  {
    id: 4,
    name: "MARGHERITA",
    description: "TOMATO SAUCE, MOZZARELLA CHEESE, BASIL",
    price: "4.800 OMR",
    category: "PIZZA",
    image: margherita
  },
  {
    id: 5,
    name: "ESPRESSO",
    description: "COFFEE",
    price: "1.600 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 6,
    name: "AMERICANO",
    description: "COFFEE",
    price: "1.700 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/v60/600/600"
  },
  {
    id: 7,
    name: "TORTIONO AL CICCOLATE",
    description: "FRESH BAKED, MOLTEN CHOCOLATE CAKE WITH VANELLA ICE CREAM ON SIDE",
    price: "4.9 OMR",
    category: "DESSERT",
    image: molten
  },
  {
    id: 8,
    name: "TIRAMISU ",
    description: "CHOCOLATE WITH MASCARPONE CHEESE & FINGER BISCUITS TOPPED WITH COCO POWDER",
    price: "4.800 OMR",
    category: "DESSERT",
    image: "https://picsum.photos/seed/tiramisu/600/600"
  },
  {
    id: 9,
    name: "ICED AMERICANO",
    description: "COFFEE",
    price: "1.900 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 10,
    name: "PICCOLO",
    description: "COFFEE",
    price: "2.000 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 11,
    name: "CORTADO",
    description: "COFFEE",
    price: "2.100 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 12,
    name: "FLAT WHITE",
    description: "COFFEE",
    price: "2.300 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 13,
    name: "CAPPUCCINO",
    description: "COFFEE",
    price: "2.400 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 14,
    name: "LATTE",
    description: "COFFEE",
    price: "2.400 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 15,
    name: "ICED LATTE",
    description: "COFFEE",
    price: "2.600 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 16,
    name: "WHITE MOCHA",
    description: "COFFEE",
    price: "2.600 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },


  {
    id: 17,
    name: "ICED WHITE MOCHA",
    description: "COFFEE",
    price: "2.800 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 18,
    name: "HOT CHOCOLATE",
    description: "COFFEE",
    price: "2.700 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 19,
    name: "STILL WATER",
    description: "WATER",
    price: "1.500 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 20,
    name: "SPARKLING WATER",
    description: "WATER",
    price: "1.500 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 21,
    name: "COCA COLA",
    description: "DRINK",
    price: "1.600 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  {
    id: 22,
    name: "COCA COLA ZERO",
    description: "DRINK",
    price: "1.600 OMR",
    category: "DRINKS",
    image: "https://picsum.photos/seed/latte/600/600"
  },
  
  
];

const CATEGORIES = ["PIZZA", "DRINKS", "DESSERT"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("PIZZA");

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3E6]">
      {/* Navigation Overlay on Hero */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-10" />

      {/* Hero Image Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
  
  {/* Background Image */}
  <img
    src={show}
    alt="Aram Coffee Night View"
    className="absolute inset-0 w-full h-full object-cover"
    referrerPolicy="no-referrer"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* CENTER LOGO */}
  <motion.img
    src={logo}
    alt="ARAM Logo"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="relative z-10 h-48 md:h-64 lg:h-72 object-contain opacity-95"
  />

</section>

      {/* Brand Message Section (Dark Gray) */}
      <section className="bg-[#1a1a1a] py-28 px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xl md:text-3xl font-sans text-[#E85278] leading-relaxed max-w-5xl mx-auto font-light uppercase tracking-[0.2em]">
            Pizzateca, a pop-up destination for fire-baked pizza in the heart of Muscat.
          </h2>
        </motion.div>
      </section>

      {/* Category Filter (Sticky) */}
      <div className="sticky top-0 z-40 bg-[#FAF3E6]/95 backdrop-blur-sm border-b border-black/5 py-6 px-6 overflow-x-auto">
        <div className="flex justify-center gap-10 min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] uppercase tracking-[0.25em] transition-colors font-light ${
                activeCategory === cat ? 'text-[#c5a059]' : 'text-black/40 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu List (1 per row - Single Column) */}
      <main className="flex-grow max-w-sm mx-auto w-full px-4 py-20">
        <div className="flex flex-col gap-28">
          
            {filteredItems.map((item) => (
              <div
  key={item.id}
  className={`group w-full ${item.category === 'DRINKS' ? 'py-4' : ''}`}
>
                {/* Image at the top of the item - Hidden for DRINKS */}
                {item.category !== 'DRINKS' && item.id !== 8 && (
  <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-10 bg-black/5">
    <img
      src={item.image}
      alt={item.name}
      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      referrerPolicy="no-referrer"
    />
  </div>
)}
                
                {/* Text below the image */}
                <div className="text-center">
                  <h3 className="text-2xl font-mono mb-3 tracking-wide uppercase">
                    {item.name}
                  </h3>
                  {item.category !== 'DRINKS' && (
                    <p className="text-sm text-black/50 mb-6 max-w-md mx-auto leading-relaxed font-extralight">
                      {item.description}
                    </p>
                  )}
                  <div className="w-10 h-[1px] bg-[#c5a059] mx-auto mb-6" />
                  <span className="text-[#c5a059] font-serif text-xl italic font-light">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
         
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-[#FAF3E6] py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
          <div className="flex justify-center">
  <img
    src={logo}
    alt="Logo"
    className="h-24 object-contain opacity-90"
  />
</div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 w-full text-center border-t border-white/10 pt-20">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6">Location</h4>
              <p className="text-sm font-light">Main Maidan, The Royal Opera House of Musical Arts </p>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6">Instagram</h4>
              <p className="text-sm font-light">@pizzateca.mct</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

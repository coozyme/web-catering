"use client";

import { useState } from "react";

// Type definition for menu items
type MenuItem = {
   id: string;
   name: string;
   category: string;
   description: string;
   badges?: string[];
   emoji?: string;
};

// Menu data - easy to edit by non-tech users
const menuData: MenuItem[] = [
   // Nasi
   { id: "nasi-1", name: "Nasi Putih", category: "Nasi", description: "Nasi pulen, hangat & wangi", emoji: "🍚" },
   { id: "nasi-2", name: "Nasi Kuning", category: "Nasi", description: "Nasi kuning spesial acara", badges: ["Favorit"], emoji: "🍛" },
   { id: "nasi-3", name: "Nasi Uduk", category: "Nasi", description: "Gurih santan, cocok pagi", badges: ["Best Seller"], emoji: "🍚" },
   { id: "nasi-4", name: "Nasi Goreng", category: "Nasi", description: "Nasi goreng spesial catering", emoji: "🍳" },

   // Ayam
   { id: "ayam-1", name: "Ayam Goreng Lengkuas", category: "Ayam", description: "Gurih, rempah meresap", badges: ["Best Seller"], emoji: "🍗" },
   { id: "ayam-2", name: "Ayam Bakar Madu", category: "Ayam", description: "Manis gurih, empuk juicy", badges: ["Favorit"], emoji: "🍗" },
   { id: "ayam-3", name: "Ayam Rica-Rica", category: "Ayam", description: "Pedas gurih kemangi", badges: ["Pedas"], emoji: "🔥" },
   { id: "ayam-4", name: "Ayam Kecap", category: "Ayam", description: "Manis kecap, lembut", badges: ["Non Pedas"], emoji: "🍗" },
   { id: "ayam-5", name: "Opor Ayam", category: "Ayam", description: "Kuah santan creamy", badges: ["Non Pedas"], emoji: "🥘" },

   // Daging
   { id: "daging-1", name: "Rendang Sapi", category: "Daging", description: "Empuk, bumbu meresap", badges: ["Best Seller", "Favorit"], emoji: "🥩" },
   { id: "daging-2", name: "Semur Daging", category: "Daging", description: "Manis gurih empuk", badges: ["Non Pedas"], emoji: "🍲" },
   { id: "daging-3", name: "Daging Lada Hitam", category: "Daging", description: "Pedas aroma lada", badges: ["Pedas"], emoji: "🌶️" },
   { id: "daging-4", name: "Empal Gepuk", category: "Daging", description: "Empuk bumbu manis", emoji: "🥩" },

   // Sayur
   { id: "sayur-1", name: "Capcay", category: "Sayur", description: "Sayur segar mix kuah", badges: ["Non Pedas"], emoji: "🥗" },
   { id: "sayur-2", name: "Tumis Kangkung", category: "Sayur", description: "Segar pedas terasi", badges: ["Pedas"], emoji: "🥬" },
   { id: "sayur-3", name: "Sayur Asem", category: "Sayur", description: "Asem segar, labu jagung", badges: ["Non Pedas"], emoji: "🥘" },
   { id: "sayur-4", name: "Tumis Buncis", category: "Sayur", description: "Buncis wortel segar", emoji: "🥕" },
   { id: "sayur-5", name: "Sayur Lodeh", category: "Sayur", description: "Santan sayur lengkap", badges: ["Non Pedas"], emoji: "🥥" },

   // Sambal
   { id: "sambal-1", name: "Sambal Ijo", category: "Sambal", description: "Pedas segar cabe hijau", badges: ["Pedas", "Favorit"], emoji: "🌶️" },
   { id: "sambal-2", name: "Sambal Merah", category: "Sambal", description: "Klasik pedas mantap", badges: ["Pedas"], emoji: "🔥" },
   { id: "sambal-3", name: "Sambal Matah", category: "Sambal", description: "Segar bawang & jeruk", badges: ["Pedas"], emoji: "🧅" },
   { id: "sambal-4", name: "Sambal Terasi", category: "Sambal", description: "Pedas gurih terasi", badges: ["Pedas"], emoji: "🦐" },
];

const categories = ["Semua", "Nasi", "Ayam", "Daging", "Sayur", "Sambal"];

export default function MenuList() {
   const [activeCategory, setActiveCategory] = useState("Semua");
   const [selectedMenus, setSelectedMenus] = useState<string[]>([]);
   const whatsappNumber = "6281234567890";

   // Filter menu by category
   const filteredMenu = activeCategory === "Semua"
      ? menuData
      : menuData.filter(item => item.category === activeCategory);

   // Toggle menu selection
   const toggleMenuSelection = (menuId: string) => {
      setSelectedMenus(prev =>
         prev.includes(menuId)
            ? prev.filter(id => id !== menuId)
            : [...prev, menuId]
      );
   };

   // Generate WhatsApp message with selected menus
   const generateWhatsAppUrl = () => {
      const selectedItems = menuData.filter(item => selectedMenus.includes(item.id));

      let message = "Halo! Saya tertarik dengan menu catering:\n\n";

      if (selectedItems.length > 0) {
         selectedItems.forEach((item, index) => {
            message += `${index + 1}. ${item.name}\n`;
         });
         message += "\nUntuk acara pada tanggal: __________\n";
         message += "Jumlah porsi: __________\n\n";
         message += "Mohon info harga dan ketersediaannya. Terima kasih!";
      } else {
         message = "Halo! Saya mau tanya tentang paket catering dan menu yang tersedia. Terima kasih!";
      }

      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
   };

   // Badge color helper
   const getBadgeColor = (badge: string) => {
      switch (badge) {
         case "Best Seller":
            return "bg-orange-100 text-orange-700 border-orange-200";
         case "Favorit":
            return "bg-pink-100 text-pink-700 border-pink-200";
         case "Pedas":
            return "bg-red-100 text-red-700 border-red-200";
         case "Non Pedas":
            return "bg-green-100 text-green-700 border-green-200";
         default:
            return "bg-gray-100 text-gray-700 border-gray-200";
      }
   };

   return (
      <section id="menu-favorit" className="py-16 sm:py-20 bg-gradient-to-b from-white to-orange-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-8">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Menu Catering Favorit
               </h2>
               <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                  Pilih menu favorit Anda dan langsung pesan via WhatsApp
               </p>

               {/* Micro-copy for conversion */}
               <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                     <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                     </svg>
                     <span>Menu bisa disesuaikan</span>
                  </div>
                  <div className="flex items-center gap-1">
                     <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                     </svg>
                     <span>Minimal order fleksibel</span>
                  </div>
                  <div className="flex items-center gap-1">
                     <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                     </svg>
                     <span>Request level pedas</span>
                  </div>
               </div>
            </div>

            {/* Category Tabs - Horizontal Scrollable */}
            <div className="mb-8 -mx-4 sm:mx-0">
               <div className="overflow-x-auto hide-scrollbar px-4 sm:px-0">
                  <div className="flex gap-2 sm:gap-3 min-w-max sm:justify-center">
                     {categories.map((category) => (
                        <button
                           key={category}
                           onClick={() => setActiveCategory(category)}
                           className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 whitespace-nowrap ${activeCategory === category
                                 ? "bg-primary-500 text-white shadow-md scale-105"
                                 : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                              }`}
                        >
                           {category}
                        </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* Instruction */}
            {filteredMenu.length > 0 && (
               <div className="text-center mb-6">
                  <p className="text-sm text-gray-600">
                     👆 <strong>Tap menu</strong> untuk memilih, lalu pesan via WhatsApp
                  </p>
               </div>
            )}

            {/* Menu Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
               {filteredMenu.map((item) => {
                  const isSelected = selectedMenus.includes(item.id);

                  return (
                     <button
                        key={item.id}
                        onClick={() => toggleMenuSelection(item.id)}
                        className={`text-left p-4 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 active:scale-95 ${isSelected
                              ? "border-primary-500 bg-primary-50 shadow-lg"
                              : "border-gray-200 bg-white hover:border-primary-200 hover:shadow-md"
                           }`}
                     >
                        {/* Selected Checkmark */}
                        {isSelected && (
                           <div className="absolute top-2 right-2 bg-primary-500 text-white rounded-full p-1">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                           </div>
                        )}

                        {/* Emoji */}
                        <div className="text-3xl mb-2">{item.emoji}</div>

                        {/* Menu Name */}
                        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">
                           {item.name}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-600 mb-3 line-clamp-1">
                           {item.description}
                        </p>

                        {/* Badges */}
                        {item.badges && item.badges.length > 0 && (
                           <div className="flex flex-wrap gap-1">
                              {item.badges.map((badge, index) => (
                                 <span
                                    key={index}
                                    className={`text-xs font-medium px-2 py-1 rounded-full border ${getBadgeColor(badge)}`}
                                 >
                                    {badge}
                                 </span>
                              ))}
                           </div>
                        )}
                     </button>
                  );
               })}
            </div>

            {/* Selected Menu Summary (Desktop) */}
            {selectedMenus.length > 0 && (
               <div className="hidden lg:block bg-gradient-to-r from-primary-500 to-orange-600 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between">
                     <div className="text-white">
                        <p className="text-sm font-medium mb-1">Menu yang dipilih:</p>
                        <p className="text-2xl font-bold">{selectedMenus.length} menu</p>
                     </div>
                     <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-primary-600 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
                     >
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span>Pesan Menu Ini via WhatsApp</span>
                     </a>
                  </div>
               </div>
            )}

            {/* General CTA (when no menu selected) */}
            {selectedMenus.length === 0 && (
               <div className="text-center mt-8">
                  <a
                     href={generateWhatsAppUrl()}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                     </svg>
                     <span>Chat & Konsultasi Menu</span>
                  </a>
               </div>
            )}
         </div>

         {/* Sticky Mobile Bottom Bar */}
         <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t-2 border-gray-200 shadow-2xl p-4">
            <a
               href={generateWhatsAppUrl()}
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-4 rounded-xl shadow-lg active:scale-95 transition-all w-full"
            >
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
               </svg>
               <span>
                  {selectedMenus.length > 0
                     ? `Pesan ${selectedMenus.length} Menu via WhatsApp`
                     : "Chat & Konsultasi Gratis"
                  }
               </span>
            </a>
         </div>

         {/* Hide scrollbar on mobile */}
         <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      </section>
   );
}

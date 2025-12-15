export default function MenuPackages() {
   const whatsappNumber = "6281234567890";

   const packages = [
      {
         name: "Paket Hemat",
         price: "25.000",
         description: "Cocok untuk meeting atau acara kecil",
         features: [
            "Nasi putih",
            "1 lauk protein (ayam/ikan)",
            "1 sayur",
            "Sambal & kerupuk",
            "Air mineral",
         ],
         highlight: false,
         minOrder: "10 porsi",
      },
      {
         name: "Paket Istimewa",
         price: "35.000",
         description: "Paling populer untuk arisan & tasyakuran",
         features: [
            "Nasi putih / nasi kuning",
            "2 lauk protein (ayam + ikan/telur)",
            "1 sayur + tumisan",
            "Sambal & kerupuk",
            "Air mineral + buah",
         ],
         highlight: true,
         minOrder: "10 porsi",
         badge: "TERPOPULER",
      },
      {
         name: "Paket Premium",
         price: "50.000",
         description: "Menu spesial untuk acara penting",
         features: [
            "Nasi putih / nasi kuning / nasi uduk",
            "3 lauk protein lengkap",
            "2 sayur pilihan",
            "Sambal, kerupuk, acar",
            "Air mineral + buah + dessert",
         ],
         highlight: false,
         minOrder: "10 porsi",
      },
      {
         name: "Paket Custom",
         price: "Nego",
         description: "Sesuaikan dengan budget & kebutuhan Anda",
         features: [
            "Menu bisa request",
            "Harga fleksibel",
            "Cocok untuk event besar",
            "Konsultasi gratis",
            "Free dekorasi buffet*",
         ],
         highlight: false,
         minOrder: "50 porsi",
      },
   ];

   const getWhatsAppUrl = (packageName: string) => {
      const message = encodeURIComponent(
         `Halo! Saya tertarik dengan ${packageName}. Boleh minta info lebih lanjut?`
      );
      return `https://wa.me/${whatsappNumber}?text=${message}`;
   };

   return (
      <section id="paket-menu" className="py-16 sm:py-20 bg-gradient-to-b from-white to-orange-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Pilih Paket Sesuai Kebutuhan
               </h2>
               <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Semua paket sudah termasuk kemasan dan pengiriman di area Jakarta & sekitarnya
               </p>
            </div>

            {/* Package Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
               {packages.map((pkg, index) => (
                  <div
                     key={index}
                     className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${pkg.highlight ? 'ring-2 ring-primary-500 scale-105 md:scale-110' : ''
                        }`}
                  >
                     {/* Badge for popular package */}
                     {pkg.badge && (
                        <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-4 py-2 rounded-bl-xl">
                           {pkg.badge}
                        </div>
                     )}

                     <div className="p-6">
                        {/* Package Name */}
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                           {pkg.name}
                        </h3>

                        {/* Price */}
                        <div className="mb-3">
                           <span className="text-4xl font-bold text-primary-600">
                              {pkg.price === "Nego" ? pkg.price : `${pkg.price}`}
                           </span>
                           {pkg.price !== "Nego" && (
                              <span className="text-gray-600 text-lg">/porsi</span>
                           )}
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-600 mb-4 min-h-[40px]">
                           {pkg.description}
                        </p>

                        {/* Features List */}
                        <ul className="space-y-2 mb-6">
                           {pkg.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                 <svg
                                    className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                 >
                                    <path
                                       fillRule="evenodd"
                                       d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                       clipRule="evenodd"
                                    />
                                 </svg>
                                 <span>{feature}</span>
                              </li>
                           ))}
                        </ul>

                        {/* Min Order */}
                        <div className="text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
                           Min. order: {pkg.minOrder}
                        </div>

                        {/* CTA Button */}
                        <a
                           href={getWhatsAppUrl(pkg.name)}
                           target="_blank"
                           rel="noopener noreferrer"
                           className={`block w-full text-center py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${pkg.highlight
                                 ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-md hover:shadow-lg'
                                 : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                              }`}
                        >
                           Pesan Sekarang
                        </a>
                     </div>
                  </div>
               ))}
            </div>

            {/* Additional Info */}
            <div className="text-center">
               <p className="text-sm text-gray-600 mb-4">
                  * Syarat dan ketentuan berlaku. Harga dapat berubah sewaktu-waktu.
               </p>
               <div className="inline-flex items-center gap-2 bg-warm-100 px-6 py-3 rounded-full">
                  <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">
                     Ada budget khusus? Chat kami untuk harga spesial!
                  </span>
               </div>
            </div>
         </div>
      </section>
   );
}

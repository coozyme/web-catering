export default function HowItWorks() {
   const steps = [
      {
         number: "1",
         title: "Pilih Paket",
         description: "Lihat menu paket yang tersedia atau request menu custom sesuai selera Anda",
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
               <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
         ),
      },
      {
         number: "2",
         title: "Chat via WhatsApp",
         description: "Hubungi kami untuk konfirmasi menu, jumlah porsi, tanggal, dan alamat pengiriman",
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
               <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
         ),
      },
      {
         number: "3",
         title: "Catering Dikirim",
         description: "Santai aja, catering akan tiba tepat waktu di lokasi acara Anda. Tinggal nikmati!",
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
               <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
            </svg>
         ),
      },
   ];

   return (
      <section className="py-16 sm:py-20 bg-gradient-to-b from-orange-50 to-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Cara Pesan Super Mudah
               </h2>
               <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Tidak perlu ribet, hanya 3 langkah dan catering Anda siap!
               </p>
            </div>

            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-12">
               {steps.map((step, index) => (
                  <div key={index} className="relative">
                     {/* Connector Line (desktop only) */}
                     {index < steps.length - 1 && (
                        <div className="hidden md:block absolute top-16 left-1/2 w-full h-1 bg-gradient-to-r from-primary-300 to-primary-200 -z-10">
                           <div className="absolute right-0 -top-1.5 w-4 h-4 bg-primary-300 rounded-full"></div>
                        </div>
                     )}

                     <div className="text-center">
                        {/* Number Badge */}
                        <div className="relative inline-flex items-center justify-center w-32 h-32 mb-6">
                           <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full animate-pulse opacity-20"></div>
                           <div className="relative bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-full w-24 h-24 flex items-center justify-center shadow-lg">
                              <div className="text-4xl font-bold">{step.number}</div>
                           </div>
                        </div>

                        {/* Icon */}
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white text-primary-600 rounded-xl shadow-md mb-4">
                           {step.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                           {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed">
                           {step.description}
                        </p>
                     </div>
                  </div>
               ))}
            </div>

            {/* CTA Box */}
            <div className="bg-gradient-to-r from-primary-500 to-orange-600 rounded-2xl p-8 text-center shadow-xl">
               <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  Siap Pesan Catering Sekarang?
               </h3>
               <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                  Tinggal klik tombol di bawah, langsung chat WhatsApp kami. Fast response!
               </p>
               <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent("Halo! Saya mau pesan catering")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-primary-600 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
               >
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>Pesan via WhatsApp</span>
               </a>
            </div>
         </div>
      </section>
   );
}

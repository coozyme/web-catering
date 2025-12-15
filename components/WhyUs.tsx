export default function WhyUs() {
   const reasons = [
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
         ),
         title: "Selalu Tepat Waktu",
         description: "Dijamin tiba sesuai jadwal. Kami tahu betapa pentingnya waktu Anda.",
         color: "blue",
      },
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
         ),
         title: "Rasa Konsisten & Enak",
         description: "Resep yang sama setiap hari, bumbu meresap sempurna. Pelanggan puas, pasti order lagi.",
         color: "red",
      },
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
               <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
            </svg>
         ),
         title: "Bisa Request Menu",
         description: "Mau nasi kuning? Ayam goreng saja? Alergi seafood? Tenang, kami flexible!",
         color: "green",
      },
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
            </svg>
         ),
         title: "Harga Masuk Akal",
         description: "Budget terbatas? Tetap bisa makan enak. Kualitas resto, harga UMKM.",
         color: "yellow",
      },
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
               <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm0 3a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
         ),
         title: "Higienis & Aman",
         description: "Dapur bersih, bahan fresh, proses masak sesuai standar kesehatan.",
         color: "purple",
      },
      {
         icon: (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
         ),
         title: "Respon Cepat",
         description: "Chat langsung dibalas. Mau tanya menu, harga, atau jadwal? Kami siap bantu!",
         color: "indigo",
      },
   ];

   const colorClasses = {
      blue: "bg-blue-50 text-blue-600",
      red: "bg-red-50 text-red-600",
      green: "bg-green-50 text-green-600",
      yellow: "bg-yellow-50 text-yellow-600",
      purple: "bg-purple-50 text-purple-600",
      indigo: "bg-indigo-50 text-indigo-600",
   };

   return (
      <section className="py-16 sm:py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Kenapa Pilih Catering Kami?
               </h2>
               <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Kami paham kebutuhan Anda. Berikut alasan kenapa ratusan pelanggan percaya sama kami
               </p>
            </div>

            {/* Reasons Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
               {reasons.map((reason, index) => (
                  <div
                     key={index}
                     className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-primary-200 transition-all duration-300"
                  >
                     {/* Icon */}
                     <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-4 ${colorClasses[reason.color as keyof typeof colorClasses]
                           } group-hover:scale-110 transition-transform duration-300`}
                     >
                        {reason.icon}
                     </div>

                     {/* Title */}
                     <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {reason.title}
                     </h3>

                     {/* Description */}
                     <p className="text-gray-600 leading-relaxed">
                        {reason.description}
                     </p>
                  </div>
               ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 text-center">
               <div className="inline-block bg-gradient-to-r from-orange-100 to-warm-100 rounded-2xl p-8">
                  <p className="text-lg font-semibold text-gray-900 mb-2">
                     Masih ragu? Chat kami dulu aja, gratis kok! 😊
                  </p>
                  <p className="text-gray-600 mb-4">
                     Tanya menu, harga, atau jadwal pengiriman
                  </p>
                  <a
                     href={`https://wa.me/6281234567890?text=${encodeURIComponent("Halo! Saya mau tanya tentang catering")}`}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                  >
                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                     </svg>
                     Chat Sekarang
                  </a>
               </div>
            </div>
         </div>
      </section>
   );
}

export default function Hero() {
   // WhatsApp number - replace with actual business number
   const whatsappNumber = "6281234567890";
   const whatsappMessage = encodeURIComponent("Halo! Saya mau tanya tentang paket catering");
   const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

   return (
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-warm-50 overflow-hidden">
         {/* Decorative background elements */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-warm-200 rounded-full opacity-20 blur-3xl"></div>
         </div>

         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
               {/* Left Content */}
               <div className="text-center lg:text-left space-y-6">
                  {/* Trust badge */}
                  <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100">
                     <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                     </svg>
                     <span className="text-sm font-medium text-gray-700">Terpercaya & Halal</span>
                  </div>

                  {/* Main Headline - H1 for SEO */}
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                     Catering Enak & Terjangkau untuk{" "}
                     <span className="text-primary-600">Semua Acara</span>
                  </h1>

                  {/* Subheadline */}
                  <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
                     Solusi catering rumahan untuk kantor, arisan, tasyakuran, dan meeting.
                     Rasa konsisten, harga bersahabat, dan pasti tepat waktu!
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                     {/* Primary CTA */}
                     <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                     >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span>Pesan via WhatsApp</span>
                     </a>

                     {/* Secondary CTA */}
                     <a
                        href="#paket-menu"
                        className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-primary-300 transition-all duration-200"
                     >
                        <span>Lihat Paket Menu</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                     </a>
                  </div>

                  {/* Quick stats */}
                  <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-6 text-sm">
                     <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                           <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                        </svg>
                        <span className="text-gray-600">500+ Pesanan</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                           <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-600">Tepat Waktu</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                           <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-600">Rasa Terjamin</span>
                     </div>
                  </div>
               </div>

               {/* Right Content - Image */}
               <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                     {/* Placeholder for food image - replace with actual image */}
                     <div className="aspect-[4/3] bg-gradient-to-br from-orange-200 to-warm-300 flex items-center justify-center">
                        <div className="text-center p-8">
                           <svg className="w-32 h-32 mx-auto text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                           </svg>
                           <p className="text-white text-lg font-medium mt-4">Nasi Kotak Catering<br />Lezat & Higienis</p>
                        </div>
                     </div>
                  </div>

                  {/* Floating badge */}
                  <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border-4 border-warm-100">
                     <div className="text-center">
                        <div className="text-3xl font-bold text-primary-600">Rp 25K</div>
                        <div className="text-sm text-gray-600">Mulai dari</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}

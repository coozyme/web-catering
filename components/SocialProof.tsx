export default function SocialProof() {
   const testimonials = [
      {
         name: "Ibu Siti",
         role: "Manager HRD",
         company: "PT Maju Jaya",
         text: "Sudah langganan 3 bulan untuk catering meeting kantor. Rasanya enak dan porsinya pas!",
         rating: 5,
      },
      {
         name: "Pak Budi",
         role: "Ketua RT",
         company: "RT 05 Tebet",
         text: "Tepat waktu dan harga sesuai budget arisan. Recommended!",
         rating: 5,
      },
      {
         name: "Ibu Ani",
         role: "Ibu Rumah Tangga",
         company: "Tasyakuran",
         text: "Pelayanan ramah, bisa request menu. Makanannya selalu fresh dan enak.",
         rating: 5,
      },
   ];

   const stats = [
      { number: "500+", label: "Pesanan Selesai" },
      { number: "150+", label: "Pelanggan Setia" },
      { number: "4.9/5", label: "Rating Kepuasan" },
      { number: "100%", label: "Halal & Higienis" },
   ];

   const trustBadges = [
      {
         icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
         ),
         text: "100% Halal",
      },
      {
         icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
         ),
         text: "Tepat Waktu",
      },
      {
         icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
               <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
               <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm0 3a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
         ),
         text: "Higienis & Berkualitas",
      },
      {
         icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
               <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
         ),
         text: "Rasa Konsisten",
      },
   ];

   return (
      <section className="py-12 sm:py-16 bg-white border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
               {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                     <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                        {stat.number}
                     </div>
                     <div className="text-sm sm:text-base text-gray-600">{stat.label}</div>
                  </div>
               ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-12 pb-12 border-b border-gray-100">
               {trustBadges.map((badge, index) => (
                  <div
                     key={index}
                     className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg"
                  >
                     {badge.icon}
                     <span className="text-sm font-medium">{badge.text}</span>
                  </div>
               ))}
            </div>

            {/* Testimonials */}
            <div className="text-center mb-8">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Dipercaya Ratusan Pelanggan
               </h2>
               <p className="text-lg text-gray-600">
                  Mereka sudah merasakan kualitas catering kami
               </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
               {testimonials.map((testimonial, index) => (
                  <div
                     key={index}
                     className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                     {/* Rating Stars */}
                     <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                           <svg
                              key={i}
                              className="w-5 h-5 text-yellow-400"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                           >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                           </svg>
                        ))}
                     </div>

                     {/* Testimonial Text */}
                     <p className="text-gray-700 mb-4 leading-relaxed">
                        &ldquo;{testimonial.text}&rdquo;
                     </p>

                     {/* Author Info */}
                     <div className="border-t border-gray-100 pt-4">
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-500">
                           {testimonial.role} · {testimonial.company}
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
}

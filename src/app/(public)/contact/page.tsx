// import ContactForm from '@/components/public/ContactForm';

// const contactDetails = [
//   {
//     title: 'The Restaurant',
//     text: '123 Culinary Lane, Baluwatar',
//     subtext: 'Kathmandu 44600, Nepal',
//     href: null, // No link for address
//   },
//   {
//     title: 'Reservations & Enquiries',
//     text: '+977-1-2345678',
//     subtext: 'Direct line available daily from 10:00 – 22:00',
//     href: 'tel:+97712345678', // Clickable on mobile
//   },
//   {
//     title: 'Electronic Correspondence',
//     text: 'hello@labellacucina.com',
//     subtext: 'For press, events, or career opportunities',
//     href: 'mailto:hello@labellacucina.com', // Opens email client
//   },
// ];

// export default function ContactPage() {
//   return (
//     <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 selection:bg-neutral-100">
      
//       {/* Editorial Header Section */}
//       <div className="max-w-3xl border-b border-neutral-200/60 pb-12 md:pb-16">
//         <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
//           Contact
//         </p>
//         <h1 className="mt-4 font-serif text-4xl font-light tracking-tight text-neutral-900 sm:text-5xl md:text-6xl md:leading-[1.1]">
//           An invitation to <span className="italic font-normal">the table</span>.
//         </h1>
//         <p className="mt-6 text-lg leading-relaxed text-neutral-500 font-light max-w-xl">
//           Whether you are planning a bespoke private gala, looking for event hosting details, or wishing to share reflections on your dining experience, our team awaits your call.
//         </p>
//       </div>

//       {/* Main Structural Grid Split (12 columns for better form width) */}
//       <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-24">
        
//         {/* Left Side: Premium Directory Meta Details */}
//         <div className="space-y-10 lg:col-span-5 lg:space-y-14">
//           {contactDetails.map((detail) => (
//             <div 
//               key={detail.title} 
//               className="group border-l border-neutral-200 pl-6 transition-colors duration-300 hover:border-amber-600 active:border-amber-600"
//             >
//               <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 transition-colors duration-300 group-hover:text-amber-700">
//                 {detail.title}
//               </h3>
              
//               {/* If href exists, render as a semantic link for mobile accessibility */}
//               {detail.href ? (
//                 <a 
//                   href={detail.href} 
//                   className="mt-3 block text-base font-medium text-neutral-800 tracking-tight transition-colors duration-300 group-hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 rounded-sm"
//                 >
//                   {detail.text}
//                 </a>
//               ) : (
//                 <p className="mt-3 text-base font-medium text-neutral-800 tracking-tight transition-colors duration-300 group-hover:text-amber-700">
//                   {detail.text}
//                 </p>
//               )}

//               {detail.subtext && (
//                 <p className="mt-1.5 text-sm text-neutral-400 font-light">
//                   {detail.subtext}
//                 </p>
//               )}
//             </div>
//           ))}
          
//           {/* Aesthetic Operating Note */}
//           <div className="rounded-2xl bg-stone-50 p-6 md:p-8 border border-stone-100">
//             <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800 mb-4">Hours of Service</h4>
//             <div className="space-y-0 text-sm text-neutral-500 font-light">
//               <div className="flex justify-between border-b border-neutral-200/40 py-2">
//                 <span>Tuesday — Sunday (Dinner)</span>
//                 <span className="font-medium text-neutral-800 tabular-nums">18:00 – 23:00</span>
//               </div>
//               <div className="flex justify-between border-b border-neutral-200/40 py-2">
//                 <span>Friday — Sunday (Lunch)</span>
//                 <span className="font-medium text-neutral-800 tabular-nums">12:00 – 15:00</span>
//               </div>
//               <div className="flex justify-between py-2 text-neutral-400 italic">
//                 <span>Mondays</span>
//                 <span>Closed</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side: Interactive Form Container */}
//         <div className="lg:col-span-7">
//           <div className="mb-8">
//             <h2 className="text-xl font-medium tracking-tight text-neutral-900">
//               Send us a message
//             </h2>
//             <p className="mt-1 text-sm text-neutral-400 font-light">
//               Our response time is typically within one business day.
//             </p>
//           </div>
          
//           {/* The interactive client component form injection */}
//           <ContactForm />
//         </div>

//       </div>
//     </main>
//   );
// }




import ContactForm from '@/components/public/ContactForm';

const contactDetails = [
  {
    title: 'Find Us',
    text: '123 Culinary Lane, Baluwatar',
    subtext: 'Kathmandu 44600, Nepal',
    href: null,
  },
  {
    title: 'Reservations',
    text: '+977-1-2345678',
    subtext: 'Available daily for bookings and inquiries',
    href: 'tel:+97712345678',
  },
  {
    title: 'Email',
    text: 'hello@labellacucina.com',
    subtext: 'For private events, press, or general feedback',
    href: 'mailto:hello@labellacucina.com',
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 selection:bg-neutral-100">
      
      {/* Editorial Header Section */}
      <div className="max-w-3xl border-b border-neutral-200/60 pb-12 md:pb-16">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
          Get in Touch
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light tracking-tight text-neutral-900 sm:text-5xl md:text-6xl md:leading-[1.1]">
          Every great evening<br className="hidden sm:block" /> begins with a <span className="italic font-normal">conversation</span>.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-neutral-500 font-light max-w-xl">
          Whether you are planning an intimate celebration, have a question about our seasonal menu, or simply want to share a memory from your last visit, we are here for you.
        </p>
      </div>

      {/* Main Structural Grid Split */}
      <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-24">
        
        {/* Left Side: Premium Directory Meta Details */}
        <div className="space-y-10 lg:col-span-5 lg:space-y-14">
          {contactDetails.map((detail) => (
            <div 
              key={detail.title} 
              className="group border-l border-neutral-200 pl-6 transition-colors duration-300 hover:border-amber-600 active:border-amber-600"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 transition-colors duration-300 group-hover:text-amber-700">
                {detail.title}
              </h3>
              
              {detail.href ? (
                <a 
                  href={detail.href} 
                  className="mt-3 block text-base font-medium text-neutral-800 tracking-tight transition-colors duration-300 group-hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 rounded-sm"
                >
                  {detail.text}
                </a>
              ) : (
                <p className="mt-3 text-base font-medium text-neutral-800 tracking-tight transition-colors duration-300 group-hover:text-amber-700">
                  {detail.text}
                </p>
              )}

              {detail.subtext && (
                <p className="mt-1.5 text-sm text-neutral-400 font-light">
                  {detail.subtext}
                </p>
              )}
            </div>
          ))}
          
          {/* Aesthetic Operating Note */}
          <div className="rounded-2xl bg-stone-50 p-6 md:p-8 border border-stone-100">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800 mb-4">Opening Hours</h4>
            <div className="space-y-0 text-sm text-neutral-500 font-light">
              <div className="flex justify-between border-b border-neutral-200/40 py-2">
                <span>Tuesday — Sunday (Dinner)</span>
                <span className="font-medium text-neutral-800 tabular-nums">18:00 – 23:00</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200/40 py-2">
                <span>Friday — Sunday (Lunch)</span>
                <span className="font-medium text-neutral-800 tabular-nums">12:00 – 15:00</span>
              </div>
              <div className="flex justify-between py-2 text-neutral-400 italic">
                <span>Mondays</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form Container */}
        <div className="lg:col-span-7">
          <div className="mb-8">
            <h2 className="text-xl font-medium tracking-tight text-neutral-900">
              Write to us
            </h2>
            <p className="mt-1 text-sm text-neutral-400 font-light">
              We read every message and will respond personally within 24 hours.
            </p>
          </div>
          
          <ContactForm />
        </div>

      </div>
    </main>
  );
}
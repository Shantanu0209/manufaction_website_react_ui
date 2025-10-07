import React from 'react'


export default function Hero(){
return (
<section className="bg-gradient-to-r from-white to-gray-50">
<div className="max-w-[var(--max-width)] mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center">
<div>
<h1 className="text-4xl md:text-5xl font-extrabold">Precision Manufacturing & Trusted Equipment</h1>
<p className="mt-4 text-gray-600 hero-sub">We design, manufacture and service industrial and SME machines tailored for food, packaging and processing industries. Built with stainless steel and robust components for long-lasting performance.</p>
<div className="mt-6 flex gap-4">
<a className="px-6 py-3 bg-primary text-white rounded-md shadow">View Products</a>
<a className="px-6 py-3 border rounded-md">Contact Sales</a>
</div>
</div>
<div className="flex justify-center">
<div className="w-full max-w-md bg-white rounded-lg shadow p-6">
<img src="/public/assets/hero-machine.jpg" alt="machine" className="rounded-md object-cover"/>
</div>
</div>
</div>
</section>
)
}

// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section className="relative bg-gray-100 py-20 flex flex-col items-center text-center">
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="text-4xl md:text-6xl font-bold text-gray-800"
//       >
//         Precision Engineering, Quality Machines
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.3, duration: 0.6 }}
//         className="mt-4 text-gray-600 max-w-xl"
//       >
//         We build world-class industrial machines tailored for your business.
//       </motion.p>

//       <motion.button
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.95 }}
//         transition={{ duration: 0.2 }}
//         className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700"
//       >
//         Explore Our Products
//       </motion.button>
//     </section>
//   );
// }

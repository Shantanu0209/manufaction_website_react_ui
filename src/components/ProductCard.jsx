// import React from 'react'
// import { Link } from 'react-router-dom'


// export default function ProductCard({p}){
// return (
// <div className="border rounded-md overflow-hidden hover:shadow-lg transition">
// <img src={p.image} alt={p.title} className="h-48 w-full object-cover"/>
// <div className="p-4">
// <h3 className="font-semibold text-lg">{p.title}</h3>
// <p className="text-sm text-gray-600 mt-2">{p.short}</p>
// <div className="mt-4 flex items-center justify-between">
// <Link to={`/products/${p.slug}`} className="text-primary font-medium">View details</Link>
// <button className="px-3 py-1 border rounded">Enquire</button>
// </div>
// </div>
// </div>
// )
// }

// import { motion } from "framer-motion";

// const ProductCard = ({ product }) => {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.97 }}
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//       className="bg-white shadow-md rounded-2xl p-4 cursor-pointer hover:shadow-xl transition-shadow"
//     >
//       <img
//         src={product.image}
//         alt={product.name}
//         className="rounded-lg w-full h-48 object-cover"
//       />
//       <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
//       <p className="text-gray-600 text-sm">{product.shortDescription}</p>
//     </motion.div>
//   );
// };

// export default ProductCard;


import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// export default function ProductCard({ p }) {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.03 }}
//       whileTap={{ scale: 0.97 }}
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4, ease: "easeOut" }}
//       viewport={{ once: true, amount: 0.3 }}
//       className="border rounded-md overflow-hidden bg-white hover:shadow-lg transition"
//     >
//       <img
//         src={p.image}
//         alt={p.title}
//         className="h-48 w-full object-cover"
//       />
//       <div className="p-4">
//         <h3 className="font-semibold text-lg">{p.title}</h3>
//         <p className="text-sm text-gray-600 mt-2">{p.short}</p>
//         <div className="mt-4 flex items-center justify-between">
//           <Link
//             to={`/products/${p.slug}`}
//             className="text-blue-600 font-medium hover:underline"
//           >
//             View details
//           </Link>
//           <button className="px-3 py-1 border rounded hover:bg-gray-100">
//             Enquire
//           </button>
//         </div>
//       </div>
//     </motion.div>
//   );
// }
export default function ProductCard({ p }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      className="border rounded-md overflow-hidden shadow-sm hover:shadow-lg transition bg-white"
    >
      <img
        src={p.image}
        alt={p.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{p.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{p.short}</p>
        <div className="mt-4 flex items-center justify-between">
          <Link to={`/products/${p.slug}`} className="text-primary font-medium">
            View details
          </Link>
          <button className="px-3 py-1 border rounded">Enquire</button>
        </div>
      </div>
    </motion.div>
  );
}

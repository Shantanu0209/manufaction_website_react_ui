// import React from 'react'
// import ProductCard from './ProductCard'


// export default function ProductList({items}){
// return (
// <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// {items.map(i=> <ProductCard key={i.id} p={i} />)}
// </div>
// )
// }

import React from "react";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

export default function ProductList({ items }) {
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.2, // each card animates one after another
          },
        },
      }}
    >
      {items.map((p) => (
        <motion.div
          key={p.slug}
          variants={{
            hidden: { opacity: 0, y: 50 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ProductCard p={p} />
        </motion.div>
      ))}
    </motion.div>
  );
}

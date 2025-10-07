import React from "react";
import { motion } from "framer-motion";

export default function ServiceItem({ title, desc, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}        // start invisible and below
      whileInView={{ opacity: 1, y: 0 }}    // animate when in viewport
      viewport={{ once: true, amount: 0.3 }} // animate only once
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}          // optional hover zoom
      className="p-6 border rounded-md bg-white shadow-sm hover:shadow-lg transition"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </motion.div>
  );
}
